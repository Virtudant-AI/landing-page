# Getting started

## Prerequisites

- [Flutter](https://flutter.dev) with Windows desktop support, or an Android emulator.
- Python 3.14 for the backend.
- The **Rust toolchain**. The app depends on `velopack_flutter` (the in-app updater), whose native-assets build hook compiles a Rust crate. Without rustup the build fails with `Building native assets failed`.

```powershell
winget install --id Rustlang.Rustup -e --source winget
```

rustup installs into `%USERPROFILE%\.cargo\bin`. A terminal opened before the install has a stale PATH, so restart your shell (or VS Code) once. `run-windows.ps1` prepends that directory for you.

!!! note "Norton users"
    `--source winget` skips the `msstore` source, which fails behind Norton TLS interception (`0x8a15005e`). If you use Norton, also disable the smart firewall under Security → Network before running.

## Run the Windows app

```powershell
.\scripts\run-windows.ps1
```

Equivalent to:

```powershell
$env:Path = "$env:USERPROFILE\.cargo\bin;$env:Path"
cd app
flutter run -d windows
```

## Run on the Android emulator

```powershell
.\scripts\run-app.ps1
```

This boots the `Pixel_9` emulator, waits for it to come online, then runs `flutter run` on it. The manual steps are:

```powershell
flutter emulators --launch Pixel_9   # takes about 60 s
cd app
flutter run -d emulator-5554
```

## Run the backend

In development the app does not start the backend for you. Start it yourself:

```powershell
multi-ai-server
# or
python -c "from multi_ai.server import run; run()"
```

It listens on port **8000**.

### Restart the backend

```powershell
.\scripts\restart-backend.ps1
```

This finds and kills whatever holds port 8000, then restarts the compiled entry point. It does **not** build. After changing a `.pyx` file, regenerate the C and recompile first:

```powershell
python scripts/regen_cython.py      # needs Cython==3.3.0
pip install -e . --no-deps
```

## Backend dependencies

`Multi-AI/requirements.txt` lists the chat-time stack (torch, transformers and friends). For GPU inference torch must be the CUDA build:

```powershell
pip install torch --index-url https://download.pytorch.org/whl/cu128
```

On-device GGUF models need none of this stack.
