# Releases

Pushing a version tag builds both platforms and opens a **draft** GitHub release:

```powershell
git tag v1.0.0
git push origin v1.0.0
```

`.github/workflows/release.yml` runs `build-windows` and `build-android` in parallel, then a `publish` job attaches both outputs. Review the draft, then publish. A manual run from the Actions tab builds the same installers as workflow artifacts without creating a release.

## Windows

`flutter build windows` does not produce a single executable. It produces `multi_ai.exe` plus DLLs and a `data/` directory. `installer/multi-ai.iss` wraps the whole tree into one `MultiAI-Setup-<version>.exe`.

### What ships and what installs later

A GitHub release asset is capped at 2 GB and the chat-time stack is about 4.5 GB, so it is split:

| In the installer (~200 MB) | Installed on first launch (~2.5 GB) |
|---|---|
| Flutter app, DLLs, `data/` | torch, transformers, accelerate, bitsandbytes |
| Embeddable CPython 3.14 | pillow, torchvision, librosa, soundfile, timm |
| Compiled `multi_ai` package | pip-system-certs |
| `bootstrap.py`, `pip.pyz`, `requirements.txt` | from PyPI and PyTorch's index |

First launch shows a setup screen with live pip output. It is skippable, because on-device GGUF models need none of it.

### Runtime layout

```text
C:\Program Files\Multi-AI\        read-only
  multi_ai.exe, *.dll, data\
  backend\python\                 embeddable CPython 3.14
  backend\multi_ai\*.pyd
  backend\bootstrap.py, pip.pyz, requirements.txt

%LOCALAPPDATA%\MultiAI\
  site-packages\                  torch et al.
  .provisioned                    the requirements.txt they satisfy
```

Dependencies live under `%LOCALAPPDATA%` so first launch needs no admin prompt. The `.provisioned` marker triggers re-provisioning when an update changes the list.

### Three traps

- The embeddable interpreter ignores `PYTHONPATH`. `bootstrap.py` reads a `MULTI_AI_PATH` variable instead and builds `sys.path` after startup.
- pip runs as a zipapp (`pip.pyz`) writing to `--target`, because Program Files isn't writable at runtime.
- The `.pyd` ABI tag must match the bundled interpreter. `server.cp314-win_amd64.pyd` loads only under CPython 3.14 on win-amd64, so `PYTHON_VERSION` and `PYTHON_EMBED_VERSION` in the workflow must share a minor version.

The installer is **unsigned**. Windows SmartScreen warns about an unknown publisher and users choose *More info*, then *Run anyway*.

## Android

Android ships as a signed APK on the same GitHub release, not through the Play Store. The APK contains only the Flutter app, since Android is on-device only.

Android refuses updates signed with a different key, so a stable keystore matters from the first release. `app/android/upload-keystore.jks` and `key.properties` are gitignored and must never be committed. CI rebuilds the keystore from repository secrets:

| Secret | Value |
|---|---|
| `ANDROID_KEYSTORE_BASE64` | Base64 of `upload-keystore.jks` |
| `ANDROID_KEYSTORE_PASSWORD` | Store and key password (PKCS12 requires them to match) |
| `ANDROID_KEY_ALIAS` | `multiai` |

The build then runs `apksigner verify --print-certs` and fails if the APK is debug-signed. Without a `key.properties` locally, Gradle falls back to debug signing so `flutter run` still works.

!!! danger
    If the keystore is lost there is no recovery. Existing installs would have to be uninstalled before accepting an update signed by a new key. Back it up in a password manager.

### Updates

`velopack_flutter` handles Windows updates but does nothing on Android. `android_update_checker.dart` instead checks the latest GitHub release at startup and shows a dismissible banner when a newer tag exists. It does not download or install anything itself.
