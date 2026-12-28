# Oasis

A little garden and a terrarium pet to look after.

**Status:** the skeleton. It serves a page, keeps an empty database, and can update itself. The
features are not built yet: see [PLAN.md](PLAN.md).

## Run it
    make build
    ./bin/oasis            # http://127.0.0.1:8907

## Settings
| Variable | Default | What |
|---|---|---|
| `OASIS_ADDR` | `127.0.0.1:8907` | loopback only |
| `OASIS_DATA_DIR` | `data` | database and snapshots |
| `OASIS_UPDATE_DIR` | `update-signal` | the update handshake |
| `OASIS_ALLOWED_HOSTS` | none | names accepted besides loopback |
| `OASIS_FRAME_ORIGINS` | none | who may frame it, such as the desktop |

## Layout
| Path | What |
|---|---|
| `cmd/`, `internal/` | the Go server |
| `web/` | the SvelteKit app |
| `deploy/` | install script, update watcher, Meridian snippets |

## Check it
    make check
Needs Go, Node, pnpm and golangci-lint. MIT licence.
