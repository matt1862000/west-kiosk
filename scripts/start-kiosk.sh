#!/usr/bin/env bash
# Serve the production build and open Chromium/Chrome in kiosk mode when available.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

if [[ ! -d dist ]]; then
  npm run build
fi

PORT="${PORT:-4173}"
URL="http://127.0.0.1:${PORT}"

npx --yes vite preview --host 127.0.0.1 --port "$PORT" &
PID=$!
trap 'kill "$PID" 2>/dev/null || true' EXIT

sleep 1

open_kiosk() {
  local bin="$1"
  shift
  if command -v "$bin" >/dev/null 2>&1; then
    "$bin" --kiosk --app="$URL" "$@" >/dev/null 2>&1 &
    return 0
  fi
  return 1
}

if open_kiosk google-chrome; then
  :
elif open_kiosk chromium; then
  :
elif open_kiosk chromium-browser; then
  :
elif [[ -d "/Applications/Google Chrome.app" ]]; then
  open -a "Google Chrome" --args --kiosk --app="$URL"
elif [[ -d "/Applications/Microsoft Edge.app" ]]; then
  open -a "Microsoft Edge" --args --kiosk "$URL"
else
  echo "Preview running at $URL — open it fullscreen on the touchscreen."
fi

wait "$PID"
