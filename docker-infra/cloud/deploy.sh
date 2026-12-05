#!/usr/bin/env bash
set -euo pipefail

main() {
  cd "$(dirname "$(readlink -f "$0")")"

  git pull --ff-only origin main

  local conf_changed=0
  if ! sudo -n docker compose exec -T caddy cat /etc/caddy/Caddyfile | cmp -s - Caddyfile; then
    conf_changed=1
  fi

  sudo -n docker compose pull caddy
  sudo -n docker compose up -d --build --remove-orphans

  if [ "$conf_changed" = 1 ]; then
    sudo -n docker compose restart caddy
  fi

  sudo -n docker image prune -af
  sudo -n docker builder prune -af --filter until=168h
  sudo -n docker volume prune -af
}

main "$@"
