# Code tab

The Code tab is a local coding agent. It reads and edits files and runs shell commands in a project folder you choose, and it asks for approval before anything risky.

## How it works

Two local processes back the tab:

- **`llama-server`** serves the selected on-device (GGUF) model over an OpenAI-compatible API, started with `--jinja` so llama.cpp applies each model family's own tool-call format. It is separate from the on-device chat engine, so chat is unaffected.
- **`opencode serve`** runs the agent loop (tool choice, edits, shell, permission checks) against that endpoint. The app drives it headless over HTTP and SSE and never shows opencode's own UI.

opencode starts on your first Code message and stays up. It handles any number of project folders through a `directory` parameter, so switching folders never restarts it. `llama-server` restarts only when you pick a different model.

## One-time installs

Both binaries must be on PATH:

- `llama-server`: [llama.cpp releases](https://github.com/ggml-org/llama.cpp/releases)
- `opencode`: `curl -fsSL https://opencode.ai/install | bash`, or `npm i -g opencode-ai` (works on Windows)

A missing binary produces a clear in-tab error rather than a hang.

## Which models work

The agent needs a model that emits real structured `tool_calls`, not prose that describes one. That depends on how the model was trained and its chat template, not on its size.

| Result | Models |
|---|---|
| Tested, works | `qwen3_0_6b`, `qwen3_1_7b`, `gemma_4_e2b`, `ministral_3_3b` (all 5/5); `falcon_3_1b` (4/5, flaky) |
| Should work, untested | Larger Qwen3 and Gemma 4, `ministral_3_8b` / `14b`, `mistral_7b`, `mistral_nemo_12b`, `llama_3_2_3b`, `llama_3_1_8b`, larger Falcon3, `gpt_oss_20b` |
| Uncertain | `llama_3_2_1b` (unreliable), larger Qwen2.5-Coder, larger Falcon-H1 |

The full table and test method are in the repository's [CODE-TAB-MODELS.md](https://github.com/Virtudant-AI/V-MULTI-AI/blob/main/CODE-TAB-MODELS.md). Results were measured 2026-10-24.

!!! tip
    Picking a model that can't call tools asks first ("Choose another" or "Use anyway").
