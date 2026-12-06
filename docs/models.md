# Models

The roster covers 68 models across families such as Gemma, Qwen, Falcon, DeepSeek R1 distills, Llama, Mistral and Ministral. Most have an on-device variant where a GGUF build exists.

## Fit ratings

Before you download a model, `hardware.pyx` rates it against your RAM and disk. The rating always comes with a reason you can read in a tooltip.

| Rating | Meaning |
|---|---|
| Optimal | Fits comfortably. |
| Possible | Should run, but slower or tighter. |
| Not recommended | Likely to fail or to be too slow. |
| Unknown | The hardware could not be assessed. |

## Colibri models

[Colibri](https://github.com/JustVugg/colibri) streams individual experts from disk, so a few very large mixture-of-experts models can run on consumer hardware. It is not a general loader. It implements five families, each with its own engine.

| Model | Params (active) | Disk | RAM (min / comfortable) | Context | License |
|---|---|---|---|---|---|
| GLM-5.2 | 744B (~40–55B) | ~372 GB | 16 / 24 GB | 1M | Apache-2.0 engine, MIT weights |
| Inkling | 975B (~41B) | ~469 GB | 64 / 120 GB | 1M | Apache 2.0 |
| Kimi K3 | 2.8T (~104B) | ~1.6 TB | 32 / 32 GB | ~1.05M | Kimi K3 License (custom) |
| DeepSeek V4 Flash | 284B (~13B) | ~167 GB | 16 / 22 GB | 1M | MIT |
| OLMoE | 7B (~1B) | ~4 GB | 8 / 8 GB | 4096 | Apache 2.0 |

How it works in the app:

- The Models tab downloads, caches and deletes these like any server model. This needs `pip install huggingface_hub`, not the full torch stack.
- Sending a chat message starts `coli serve --model <path> --port 8010` automatically and waits for `/health`.
- Only one Colibri process runs at a time. Switching models stops the previous one.
- You install the `coli` binary yourself, once, from [Colibri's releases](https://github.com/JustVugg/colibri/releases) and put it on PATH. Without it, chat returns a clear "install `coli`" message.
- Chatting never triggers a download. Weights must already be on disk.

!!! warning
    GLM-5.2 and Inkling use pre-converted community int4 mirrors. Inkling's 64 GB RAM floor is Colibri's own threshold, and below it the process dies mid-generation.
