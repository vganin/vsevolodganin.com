#!/usr/bin/env bash
set -euo pipefail

main() {
  cd "$(dirname "$(readlink -f "$0")")"

  git pull --ff-only origin main

  if ! docker compose exec -T caddy cat /etc/caddy/Caddyfile | cmp -s - Caddyfile; then
    docker compose restart caddy
  fi

  local services
  services=$(docker compose ps --services --status running)
  if [ -z "$services" ]; then
    echo "No running services, skipping container refresh"
    exit 0
  fi
  docker compose pull $services
  docker compose up -d --build --no-deps --remove-orphans $services

  docker image prune -af
  docker volume prune -af
}

main "$@"
