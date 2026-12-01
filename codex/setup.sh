#!/usr/bin/env bash
# Codex Cloud environment setup script.
# Paste `bash codex/setup.sh` into the environment's Setup script field.
# Runs while the setup phase has internet access.
set -euo pipefail
pip install --quiet quarto2==0.47.0
q2 --version
