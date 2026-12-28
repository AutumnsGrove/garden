# Install

First time, on the box:

    git clone https://github.com/AutumnsGrove/oasis ~/Oasis
    cd ~/Oasis
    cp .env.example .env && chmod 600 .env      # set OASIS_ALLOWED_HOSTS
    sudo deploy/install.sh
    sudo tailscale serve --bg --https=8907 http://127.0.0.1:8907

The image package on GHCR must be public, because the box and the watcher pull without a login.

Check it: `curl -s http://127.0.0.1:8907/healthz` and `docker compose exec oasis /oasis doctor`.

Restore: `docker compose stop`, copy a snapshot over `data/oasis.db`, delete the `-wal` and `-shm`
files beside it, `docker compose up -d`.

Uninstall: `docker compose down`, `sudo systemctl disable --now oasis-update.path oasis-tick.timer`,
remove the unit files.
