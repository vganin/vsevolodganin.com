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
    docker compose exec -T caddy caddy reload --config - --adapter caddyfile < Caddyfile
  fi

  docker compose pull $services
  docker compose up -d --build --no-deps --remove-orphans $services

  docker image prune -af
  docker volume prune -af
}

main "$@"
