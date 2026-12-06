# Architecture

Multi-AI is a hybrid Dart and Python system.

```mermaid
flowchart LR
  App["Flutter app (app/)"] -->|HTTP :8000| Backend["Python backend (Multi-AI/multi_ai)"]
  App --> OnDevice["On-device engine (llamadart, GGUF)"]
  Backend --> Torch["transformers / torch models"]
  Backend -->|HTTP :8010| Colibri["coli serve (Colibri)"]
```

## Pieces

| Piece | Location | Role |
|---|---|---|
| Flutter app | `app/` | The UI shell: sidebar, add-on tabs (Chat, Code), model pool, updater. |
| Backend | `Multi-AI/multi_ai/` | Cython-compiled package. `server.pyx` serves the API, `hardware.pyx` rates models against your machine, `models/` holds one file per model. |
| Tests | `Multi-AI/tests/` | pytest suites for the roster, hardware fit, downloads, the generation pipeline and the OpenAI-compatible route. |
| Installer | `installer/` | Inno Setup script and the runtime bootstrap for Windows. |
| Scripts | `scripts/` | Run, restart and Cython regeneration helpers. |

## Three ways a model runs

1. **On-device (GGUF)**: the app runs the model itself through `llamadart`, a llama.cpp binding. No backend or Python dependencies are needed.
2. **Server (`_REPO_ID`)**: the backend downloads the weights from Hugging Face and runs them through transformers and torch.
3. **External endpoint (`_COLIBRI_REPO_ID`)**: for very large mixture-of-experts models the backend starts a separate `coli serve` process and proxies to it. See [Models](models.md#colibri-models).

Each model file declares which path it uses, so adding a model means adding one file under `Multi-AI/multi_ai/models/`.

## Backend lifecycle

In a packaged build the app owns the backend. `app/lib/backend_process.dart` spawns it, polls `/api/hello` until it is healthy, and kills it on exit. It first checks whether something already answers on port 8000 and adopts it, so a hand-started server or an orphan from a crash never causes an "address in use" loop.

In development there is no `backend/` directory next to the executable, so `BackendRuntime.isBundled` is false and the app goes straight to the chat screen.

## Add-ons

The sidebar shows a two-per-row grid of add-on tabs. An unavailable tab is disabled with the reason as a tooltip, never hidden. Each add-on supplies its own sidebar panel and optional top-bar content.
