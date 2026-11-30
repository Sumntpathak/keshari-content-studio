#!/usr/bin/env bash
# Usage: render_final.sh <footage> <final.mp4>   (run from anywhere)
# Renders preview + transparent WebM, then composites onto the footage keeping its audio.
set -euo pipefail
FOOT="${1:?footage path}"; FINAL="${2:?output mp4}"
DIR="${REEL_DIR:-}"
[ -n "$DIR" ] || DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../../../reel-graphics" 2>/dev/null && pwd || true)"
[ -n "$DIR" ] && [ -f "$DIR/package.json" ] || DIR="/home/user/keshari-content-studio/reel-graphics"
[ -f "$DIR/package.json" ] || { echo "reel-graphics project not found; set REEL_DIR=/path/to/reel-graphics" >&2; exit 1; }
cd "$DIR"
BROWSER="${BROWSER:-/opt/pw-browsers/chromium_headless_shell}"
[ -d node_modules ] || npm install --no-audit --no-fund
mkdir -p out
npx remotion render KeshariReelPreview out/keshari-graphics-preview.mp4 --browser-executable="$BROWSER" --concurrency=4 --crf=20 --log=error
npx remotion render KeshariReelGraphics out/keshari-graphics-alpha.webm --codec=vp9 --image-format=png --pixel-format=yuva420p --browser-executable="$BROWSER" --concurrency=4 --log=error
W=$(grep -oP "export const W = \K[0-9]+" src/theme.ts); H=$(grep -oP "export const H = \K[0-9]+" src/theme.ts)
ffmpeg -v error -y -i "$FOOT" -c:v libvpx-vp9 -i out/keshari-graphics-alpha.webm \
  -filter_complex "[0:v]scale=${W}:${H},setsar=1[b];[b][1:v]overlay=0:0:format=auto,format=yuv420p[v]" \
  -map "[v]" -map 0:a? -c:v libx264 -preset slow -crf 18 -profile:v high -r 30 -c:a aac -b:a 192k -movflags +faststart -shortest "$FINAL"
ffprobe -v error -show_entries format=duration,size -of default=nw=1 "$FINAL"
echo "done -> $FINAL"
