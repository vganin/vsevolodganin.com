#!/usr/bin/env bash
set -euo pipefail

main() {
  cd "$(dirname "$(readlink -f "$0")")"

  git pull --ff-only origin main

  sudo -n docker compose pull caddy
  sudo -n docker compose up -d --build --remove-orphans

  local attempt
  for attempt in {1..10}; do
    if sudo -n docker compose exec -T caddy caddy reload --config /etc/caddy/Caddyfile; then
      break
    fi
    if [ "$attempt" = 10 ]; then
      echo "Caddy reload failed" >&2
      exit 1
    fi
    sleep 1
  done

  sudo -n docker image prune -af
  sudo -n docker volume prune -af
}

main "$@"
