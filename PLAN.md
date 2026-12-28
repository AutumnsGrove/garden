# Plan

## Intake
- Name: Garden
- One sentence: A cozy garden and terrarium you arrange, with small creatures living in it.
- Homelab doc: homelab/docs/garden.md
- Port: 8907 (reserved 2026-12-28)
- Backend: Go
- Frontend: SvelteKit
- Data: your arrangements, creatures, basket and recipes in SQLite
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
- Mockups: `mockups/`, drawn 2026-12-28
- Meridian: everyday, build stamp, restart/stop/start/update
- Installable app: yes (manifest, icons, shell worker)
- Post-boot check: check_docker_health + check_http http://localhost:8907/healthz
- Cloudflare Worker: no
- Licence: MIT

## What it is
A cozy scene you arrange and can leave up on screen. It is its own app and also lives in the desktop,
which frames it (and can later show it on a live tile). Original art. Arranging is the main thing.

- **Two places, one collection:** a glass tank and an open patch.
- **Watch:** the scene fills the screen with no controls. Creatures potter, leaves sway, and day and
  night follow your clock.
- **Arrange:** drag pieces from a tray; resize, flip, bring forward, put away.
- **Look after:** trim, mist, offer a leaf. Trimmings go in your basket.
- **Collect:** materials from trimming and finds, and creatures that move in when you make somewhere
  they like.
- **Make:** recipes show what you can work towards. Some are silhouettes with a hint, found by
  putting things together. A miss uses nothing up.
- **Gentle:** nothing dies, leaves or is lost because you were away. No coins, shop or countdowns.

Creatures to start with: snail, frog, axolotl, isopod, moth, Toddlecap (a walking mushroom), moss puff
and lantern newt.

## Any screen
The state is on the server, so every device shows the same garden. Each scene has a square in the
middle that is always fully visible and holds the arrangement. Extra space is filled with sky, soil
or scenery; nothing is stretched or cut off.

## Slices
| Slice | State |
|---|---|
| 0 Skeleton and rules | done |
| 1 A way in | written, not yet run on the box |
| 2 Update handshake and image publishing | written, not yet run on the box |
| 3 Data layer | empty database, snapshot and doctor |
| 4 Meridian and homelab | snippets and doc written, not installed |
| 5 Backups | before real data |
| Mockups | done |
| 6 The product | next |

## Open
- On a phone the whole square is small under a lot of sky. Zoom in and swipe sideways instead?
- Night may be too dark for a screen left up.
- How the desktop shows it: framed app, live tile, or a background.
- How often finds and new creatures arrive.
