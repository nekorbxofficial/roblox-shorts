#!/usr/bin/env bash
set -euo pipefail

FILE="${1:-out/neko_huss_short.mp4}"
test -s "$FILE"

ffprobe -v error -select_streams v:0 \
  -show_entries stream=width,height,r_frame_rate,codec_name \
  -show_entries format=duration,size \
  -of default=noprint_wrappers=1 "$FILE"

mkdir -p /tmp/reel_check
ffmpeg -y -i "$FILE" -vf "fps=1,scale=360:-1" /tmp/reel_check/frame_%02d.jpg >/dev/null 2>&1
ls -1 /tmp/reel_check/frame_*.jpg | wc -l
