#!/usr/bin/env bash
set -euo pipefail

main() {
  cd "$(dirname "$(readlink -f "$0")")"

  git pull --ff-only origin main

  local conf_changed=0
  if ! sudo -n docker compose exec -T nginx cat /etc/nginx/user_conf.d/default.conf | cmp -s - nginx.conf; then
    conf_changed=1
  fi

  sudo -n docker compose pull nginx
  sudo -n docker compose up -d --build --remove-orphans

  if [ "$conf_changed" = 1 ]; then
    sudo -n docker compose restart nginx
  else
    sudo -n docker compose exec -T nginx nginx -s reload
  fi

  sudo -n docker image prune -f
}

main "$@"
