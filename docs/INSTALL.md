# Install

First time, on the box:

    git clone https://github.com/AutumnsGrove/garden ~/Garden
    cd ~/Garden
    cp .env.example .env && chmod 600 .env      # set GARDEN_ALLOWED_HOSTS
    sudo deploy/install.sh
    sudo tailscale serve --bg --https=8907 http://127.0.0.1:8907

The image package on GHCR must be public, because the box and the watcher pull without a login.

Check it: `curl -s http://127.0.0.1:8907/healthz` and `docker compose exec garden /garden doctor`.

Restore: `docker compose stop`, copy a snapshot over `data/garden.db`, delete the `-wal` and `-shm`
files beside it, `docker compose up -d`.

Uninstall: `docker compose down`, `sudo systemctl disable --now garden-update.path garden-tick.timer`,
remove the unit files.
