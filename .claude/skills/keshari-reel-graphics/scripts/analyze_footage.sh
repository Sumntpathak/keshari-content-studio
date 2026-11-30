#!/usr/bin/env bash
# Usage: analyze_footage.sh <video> [outdir]
# Prints basic facts + scene-cut times and writes a 1fps contact sheet (contact.jpg).
set -euo pipefail
V="${1:?video path}"; OUT="${2:-./footage-analysis}"; mkdir -p "$OUT"
ffprobe -v error -show_entries format=duration,size:stream=codec_type,codec_name,width,height,r_frame_rate -of default=nw=1 "$V"
echo "--- scene cuts (s) ---"
ffmpeg -hide_banner -i "$V" -vf "select='gt(scene,0.25)',showinfo" -f null - 2>&1 | grep -o "pts_time:[0-9.]*" | sed 's/pts_time://' | tr '\n' ' '; echo
echo "--- loudness ---"
ffmpeg -hide_banner -i "$V" -af volumedetect -f null - 2>&1 | grep -E "mean_volume|max_volume" || true
ffmpeg -v error -y -i "$V" -vf "fps=1,scale=270:-1,tile=7x4" -frames:v 1 "$OUT/contact.jpg"
echo "contact sheet: $OUT/contact.jpg  (read it to plan scenes; red flags: dark frames = text goes white, bright sky = text goes navy)"
