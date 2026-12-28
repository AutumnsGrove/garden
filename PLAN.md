# Plan

## Intake
- Name: Garden
- One sentence: A little garden and a terrarium pet to look after.
- Homelab doc: homelab/docs/garden.md
- Port: 8907 (reserved 2026-12-28)
- Backend: Go
- Frontend: SvelteKit
- Data: the state of your garden and pet in SQLite
- Backup: none yet, because there is nothing to lose. A bucket of its own before the first real data
  (house sheet 8.5)
- Exposure: loopback + tailscale serve
- Identity lock: Host + Origin. Revisit before real data
- Outbound calls: none
- Secrets: none yet
- Models/providers: none
- Irreversible actions in the UI: deleting anything confirms first
- Limits: request timeouts 30 s (set); `mem_limit` 128m / `memswap_limit` 192m (a guess, measure on
  the box). Size limits: with the features
- Mockups: none yet. They come before the first screen
- Meridian: everyday, build stamp, restart/stop/start/update
- Installable app: yes (manifest, icons, shell worker)
- Post-boot check: check_docker_health + check_http http://localhost:8907/healthz
- Cloudflare Worker: no
- Licence: MIT

## What it is
A small game that changes over days: a garden you trim and arrange, and a pet that lives in a
terrarium. It is its own app and also lives in the desktop, which frames it (and can later show it on
a live tile). Original art.

## Slices
| Slice | State |
|---|---|
| 0 Skeleton and rules | done |
| 1 A way in | written, not yet run on the box |
| 2 Update handshake and image publishing | written, not yet run on the box |
| 3 Data layer | empty database, snapshot and doctor |
| 4 Meridian and homelab | snippets and doc written, not installed |
| 5 Backups | before real data |
| Mockups | next |
| 6 The product | |

## Open
- Nothing should die because you were away: gentle is the point, to be confirmed.
- What "manicure" means in play: trimming, arranging, decorating.
- How the desktop shows it: framed app, live tile, or a background.
