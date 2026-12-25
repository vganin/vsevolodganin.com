# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

Infrastructure-as-config for two hosts plus a small personal website. There is no test suite or linter; "building" means validating Compose/Caddy config or building the Next.js site.

- `docker-infra/home/` — the home server stack (the bulk of the repo): one `docker-compose.yml` with media, download, monitoring, AI, notes, and SSO services, fronted by Caddy.
- `docker-infra/cloud/` — the public `vsevolodganin.com` host: builds `website-src/` and serves it behind Caddy (automatic HTTPS; certs in `/var/lib/vsevolodganin.com/caddy/data`).
- `website-src/` — Next.js 14 (pages router) + MUI site. Pages live in `pages/`, theme in `src/theme.tsx`, static assets (CV, icons) in `public/`. `/click-track/` is the promo page of the Click Track app, with a playable demo in `src/click-track/`; its sounds and screenshots in `public/click-track/` are copies from the app. `/click-track/privacy/` is linked from the app and both stores, so its address must not change.

## Commands

```sh
# Website
cd website-src && npm ci && npm run dev     # local dev server
cd website-src && npm run build              # production build (also what the Dockerfile runs)

# Validate Compose config (needs a .env with the required vars, see below)
cd docker-infra/home && docker compose config -q

# Run a stack
cd docker-infra/home && docker compose up -d   # or docker-infra/cloud

# Validate the Caddyfile
docker run --rm -v "$PWD/docker-infra/home/Caddyfile:/etc/caddy/Caddyfile:ro" caddy:2.11.9-alpine caddy validate --config /etc/caddy/Caddyfile
```

## Deployment

Each host has its own workflow, triggered on push to `main` only when its files change (`on.push.paths`): `.github/workflows/deploy-home.yml` for `docker-infra/home/**`, `.github/workflows/deploy-cloud.yml` for `docker-infra/cloud/**` and `website-src/**` (each also for edits to itself). Both can be run manually via `workflow_dispatch`. A skipped host keeps its old checkout until its next deploy `git pull`s.

**Cloud** (`deploy-cloud.yml`): SSHes in as `opc` with a dedicated key whose `authorized_keys` entry is `command="/home/opc/vsevolodganin.com/docker-infra/cloud/deploy.sh",restrict`, so the key can only run that script (the workflow's `script:` is ignored). `deploy.sh` (body wrapped in `main()` so bash parses it fully before `git pull` rewrites the file) does `git pull`, rebuilds the website, recreates changed containers, and runs `caddy reload` (no dropped connections; a no-op when the config is unchanged; retried because a just-recreated Caddy may not be ready yet). The reload sees new config because the whole `docker-infra/cloud/caddy/` directory is bind-mounted, not the single file. Caddy resolves `website` per connection, so a recreated website container needs no reload, and `lb_try_duration` holds requests while the website is being swapped instead of returning 502. `caddy` must not have `depends_on: website`: the host's older Compose would then recreate Caddy, dropping ports 80/443, every time the website is replaced. Only recreating the Caddy container itself (image bump, Compose change) causes a short outage. It then removes every image no container uses (`docker image prune -af`) and every volume no container uses (`docker volume prune -af`). The SSH endpoint must be the host's IP, not `vsevolodganin.com`, which is proxied by Cloudflare. Secrets: `CLOUD_SSH_ENDPOINT`, `CLOUD_SSH_USER`, `CLOUD_SSH_KEY`.

**Home** (`deploy-home.yml`): SSHes in as `github-actions-deploy` with a key whose `authorized_keys` entry is `command="/home/vsga/vsevolodganin.com/docker-infra/home/deploy.sh",restrict`. `deploy.sh` (wrapped in `main()` like the cloud one) runs `git pull`, then, if Caddy is running, recreates it only if its image or Compose config changed and reloads the Caddyfile (no dropped connections; a no-op when unchanged; retried like on cloud), then pulls and recreates **only the services already running** (`docker compose ps --services --status running`). So a newly added service is not started by CI; it has to be brought up manually on the host once. One-shot containers (`restart: "no"`, e.g. `vuetorrent-updater`, which clones/pulls the VueTorrent WebUI into `${APP_DATA_PATH}/vuetorrent`) are never "running", so CI never re-runs them either. After a successful refresh it runs `docker image prune -af` and `docker volume prune -af`. The image prune removes every image on the host that no container (running or stopped) uses, so old version tags go too. The image of a service whose container was removed (`docker compose down`/`rm`, `run --rm`) is deleted and has to be pulled again. The no-running-services early exit skips the cleanup.

On both hosts cleanup comes last, so it only runs once the deploy commands succeeded, and a failing prune fails the workflow run. Neither script prunes containers. Volume pruning also deletes unused named volumes, which is safe only because all state lives in bind mounts: keep it that way, since a named volume whose container was removed is deleted on the next deploy.

Ordering matters: the home `deploy.sh` reloads Caddy **before** recreating apps, so a commit that both adds an SSO route and relaxes an app's own auth never exposes the app unauthenticated. Keep such changes in one commit, or land the Caddy/Authentik side first.

Dependabot (`.github/dependabot.yml`) bumps image tags weekly in `docker-infra/home/docker-compose.yml` (Beszel images grouped), `docker-infra/cloud/docker-compose.yml` (Caddy) and the `website-src/Dockerfile` base image, plus the website's npm packages (minor/patch grouped into one PR, majors separate). Images are pinned to exact versions (or digests), so keep that convention when adding services.

## Home stack architecture

- **Ingress**: Caddy is the only service publishing 80/443 (plus a few P2P ports: qBittorrent 13627, slskd 50300). Every web UI gets a `<name>.vsevolodganin.com` block in `Caddyfile` that proxies to the Compose service name and internal port. Adding a service generally means adding both a Compose service and a Caddyfile block. `ddns` keeps `home.vsevolodganin.com` pointed at the house via Cloudflare.
- **Host-network services**: `plex` and `beszel-agent` use `network_mode: host`; Caddy reaches Plex via `host.docker.internal:32400` (`extra_hosts: host-gateway`).
- **SSO**: Authentik (`authentik-server`, `authentik-worker`, `authentik-postgresql`) at `auth.vsevolodganin.com`. Configuration is declarative via blueprints in `authentik-blueprints/` (mounted to `/blueprints/custom`): `home.yaml` holds providers/applications/outpost, `recovery.yaml` a password-recovery flow with email verification (uses the SMTP secret). Every web UI except Plex and Obsidian LiveSync is behind it, in one of two ways:
  - **forward_auth** (Navidrome, Dozzle, Beets, qBittorrent, Lidarr, slskd, pyLoad, File Browser): a proxy provider + application in `home.yaml`, the provider added to the embedded outpost, and a Caddy `route` that strips `Remote-*`, proxies `/outpost.goauthentik.io/*`, and runs `forward_auth` (copying `X-Authentik-Username>Remote-User`). Each app's own login is off or trusts the header: Navidrome `ExtAuth` over a **unix socket** (`navidrome-socket` volume; `/rest/*` and `/share/*` bypass SSO), Dozzle `forward-proxy`, File Browser `auth.method=proxy` (in its DB), Lidarr `LIDARR__AUTH__METHOD=External` (`/api/*`, `/feed/*` bypass SSO, API-key protected), slskd `--no-auth` (as a CLI arg in `command:`, since CLI args override `slskd.yml` and env vars do not), qBittorrent subnet whitelist (in its conf), pyLoad `webui.autologin`. Apps with header trust or no auth are reachable unauthenticated from inside the Docker network.
  - **Native OIDC** (Beszel, Open WebUI, Immich): an OAuth2 provider + application in `home.yaml`. The client secret lives in `${SECRETS_PATH}/<app>/oidc-client-secret`, is mounted as a Compose secret into the app and into both Authentik containers, and the blueprint reads it with `!File /run/secrets/<app>-oidc-client-secret`. Beszel's OAuth client is configured in the PocketBase UI (`/_/`); Open WebUI reads it from env (the secret via a `command:` wrapper). Password login is off for all three (Beszel `DISABLE_PASSWORD_AUTH`, Open WebUI `ENABLE_PASSWORD_AUTH=false`, Immich `IMMICH_CONFIG_PASSWORD_LOGIN_ENABLED=false`, enforced server-side on every start). Open WebUI's `oauth.*` env is read on every start (`ENABLE_OAUTH_PERSISTENT_CONFIG` defaults to false), but `WEBUI_URL` and `ENABLE_LOGIN_FORM` are PersistentConfig: only seeded into its DB on first start, so on an existing install change them in Admin Panel > Settings > General.
  - **Logout**: logging out of Authentik does not end forward_auth sessions (the embedded outpost ignores the session-end signal). The `logout-end-proxy-sessions` expression policy in `home.yaml`, bound to the invalidation flow, deletes the proxy sessions whose `sid` claim (the hashed Authentik session key) matches the login being ended, while the user is still logged in.
  - **Access**: every application has group policy bindings in `home.yaml`: `authentik Admins` on all, plus `Family` on Navidrome, qBittorrent and Immich. A new application must get its own bindings, since an application with none admits every user. Users themselves are created in the Authentik UI (not the blueprint, to keep them out of the repo) and get their password via the admin's "Create/Email recovery link" (the brand's recovery flow is set by the blueprint). When binding to a flow, target it as `!Find [authentik_policies.policybindingmodel, [flow__slug, ...]]`: a flow's own pk differs from its `pbm_uuid`, so `!Find [authentik_flows.flow, ...]` never matches the existing binding and the blueprint fails on re-apply.
- **Photos**: Immich at `photos.vsevolodganin.com` (`immich-server`, `immich-machine-learning`, `immich-postgresql`, `immich-redis`). Originals, thumbnails and nightly database dumps live in `${HDD_PATH}/photos` (originals under `library/<user>/<year>/<date>/`), the live database in `${APP_DATA_PATH}/immich/postgresql`, which should be on an SSD. Settings given as `IMMICH_CONFIG_*` env vars are locked in its web UI. The setup wizard is off (`IMMICH_ALLOW_SETUP=false`) so that nobody can claim the admin account: the `immich` scope mapping in `home.yaml` makes `authentik Admins` Immich admins and everyone else an ordinary user, and an admin has to log in first. Keep the server and machine-learning images on the same version. The Postgres image is excluded from Dependabot: change it only as Immich's release notes say.
- **Caddyfile reloads**: it is a single-file bind mount, so after `git pull` the running container still sees the old file (until it restarts). Reload by piping the host file in: `docker compose exec -T caddy caddy reload --config - --adapter caddyfile < Caddyfile` (the deploy does this); a reload from `/etc/caddy/Caddyfile` would load the old one. Every `reverse_proxy` and `forward_auth` does `import retry` (`lb_try_duration`), which holds requests while an app container is being swapped instead of returning 502; add it to new ones.
- **Music pipeline**: lidarr / slskd / qBittorrent / pyload download into `${HDD_PATH}/downloads/*`; `beets-flask` imports into `${HDD_PATH}/musick` using `beets.yaml` (custom plugins in `beetsplug/`, extra pip deps in `beets-flask-requirements.txt`, apt deps in `beets-flask-startup.sh`); Navidrome serves `musick` read-only with its scanner disabled — beets' `subsonicupdate` plugin triggers rescans.
- **Config vs. state**: config files tracked in this repo are bind-mounted read-only (`./x:/path:ro`); all mutable state lives under `${APP_DATA_PATH}/<service>/`, media under `${HDD_PATH}`.
- **Monitoring**: Beszel hub + agent (agent gets `/dev/sda` and `SYS_RAWIO` for SMART, disk mounts under `/extra-filesystems/<dev>__<name>`); Dozzle for container logs/actions.

## Required untracked files (home)

These must exist on the host for `docker compose` to work (all vars use `${VAR:?error}`, so missing ones fail fast):

- `docker-infra/home/.env` (gitignored; copy from `.env.example`): `HDD_PATH`, `APP_DATA_PATH`, `SECRETS_PATH`, `OBSIDIAN_COUCHDB_USER`. Non-secret values only; keep `.env.example` in sync when adding a var
- `${SECRETS_PATH}/` (outside the repo, so `git clean`/re-clone can't touch it):
  - `ddns/api-key`
  - `beets/secret-config.yaml` (included by `beets.yaml`; holds `fetchart.fanarttv_key`, `fetchart.lastfm_key`, `subsonic.user/pass/auth`)
  - `authentik/secret-key`, `authentik/postgres-password`, `authentik/smtp-password`
  - `authentik/bootstrap.env` (optional; initial admin bootstrap)
  - `beszel/oidc-client-secret`, `open-webui/oidc-client-secret`, `immich/oidc-client-secret` (OIDC client secrets, e.g. `openssl rand -hex 32`)
  - `immich/postgres-password` (letters and digits only, e.g. `openssl rand -hex 32`)
  - `navidrome/lastfm-apikey`, `navidrome/lastfm-secret`
  - `obsidian-livesync/couchdb-password`

Secrets are passed as Compose `secrets` and read from `/run/secrets/...` (Authentik uses `file://` env values; images with no `*_FILE` support, i.e. Open WebUI, Navidrome, CouchDB and Immich (for its OIDC secret), get a `sh -c 'export X="$$(cat /run/secrets/...)" && exec <original entrypoint/cmd>'` wrapper, which must be updated if an image bump changes its entrypoint) — follow that pattern rather than putting secrets in `.env` or tracked files.

Files under `${SECRETS_PATH}` are owned `vsga:vsga`, dirs `2750`, files `640` (owner read/write, group read-only, others nothing). Group read is required, not optional: the CI deploy SSHes in as `github-actions-deploy` (in the `vsga` group), and files the compose client reads itself (e.g. `env_file: ${SECRETS_PATH}/authentik/bootstrap.env`) otherwise fail with "permission denied".
