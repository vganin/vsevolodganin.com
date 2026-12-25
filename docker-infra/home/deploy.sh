#!/usr/bin/env bash
set -euo pipefail

main() {
  cd "$(dirname "$(readlink -f "$0")")"

  git pull --ff-only origin main

  local services
  services=$(docker compose ps --services --status running)
  if [ -z "$services" ]; then
    echo "No running services, skipping container refresh"
    exit 0
  fi

  if grep -qx caddy <<<"$services"; then
    docker compose pull caddy
    docker compose up -d --no-deps caddy

    local attempt
    for attempt in {1..10}; do
      if docker compose exec -T caddy caddy reload --config - --adapter caddyfile < Caddyfile; then
        break
      fi
      if [ "$attempt" = 10 ]; then
        echo "Caddy reload failed" >&2
        exit 1
      fi
      sleep 1
    done
  fi

  docker compose pull $services
  docker compose up -d --build --no-deps --remove-orphans $services

  docker image prune -af
  docker volume prune -af
}

main "$@"
