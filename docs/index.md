# Multi-AI

Multi-AI is a local-first chat client for running language models on the device that asks the question. It pairs a Flutter app (Windows, Android) with an optional Python backend, and is built by Virtudant AI.

Source: [Virtudant-AI/V-MULTI-AI](https://github.com/Virtudant-AI/V-MULTI-AI)

## Why it exists

Multi-AI aims to make on-device inference a viable default rather than a fallback. Every model that runs locally is a query shared cloud infrastructure never has to serve.

| Problem | Where this project stands |
|---|---|
| Training cost | Not addressed. Out of scope until the project goes beyond running existing models. |
| Inference cost | The target. Inference is roughly 80–90% of AI compute demand, and local inference removes the query from the shared tally. The cost moves to local battery drain, which the user controls. |
| Hardware | Reuse over extraction. A phone or laptop you already own needs no new mining. |

## What's in the app

- **Chat**: talk to a local model, with optional web access and image or audio attachments when the model supports them.
- **Code**: a local coding agent that reads and edits files in a project folder. See [Code tab](code-tab.md).
- **Models**: a roster of models, each rated for your hardware before you download it. See [Models](models.md).

## Where to go next

1. [Getting started](getting-started.md) to run the app from source.
2. [Architecture](architecture.md) for how the app, backend and model paths fit together.
3. [Releases](releases.md) to build and ship installers.
