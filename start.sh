#!/bin/sh
# Serve Study Companion at http://localhost:3001 (Ctrl+C to stop). Port 3001 so it can run next to Trading Companion (3000).
cd "$(dirname "$0")" || exit 1
exec python3 -m http.server 3001 --bind 127.0.0.1
