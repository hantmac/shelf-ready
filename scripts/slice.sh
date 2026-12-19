#!/bin/bash
# Render a long HTML canvas and cut it into equal store screenshots.
# usage: slice.sh canvas.html frameWidth frameHeight count outDir
set -euo pipefail
page=$1; fw=$2; fh=$3; n=$4; out=$5
CHROME=${CHROME:-"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"}
mkdir -p "$out"
tmp=$(mktemp -d)
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files \
  --user-data-dir="$tmp/profile" --force-device-scale-factor=1 \
  --window-size=$((fw * n)),$fh --screenshot="$tmp/long.png" "file://$(cd "$(dirname "$page")" && pwd)/$(basename "$page")" >/dev/null 2>&1 &
pid=$!
for _ in $(seq 1 90); do sleep 1; kill -0 $pid 2>/dev/null || break; done
kill -9 $pid 2>/dev/null || true
[ -f "$tmp/long.png" ] || { echo "render failed" >&2; exit 1; }
cp "$tmp/long.png" "$out/long.png"
for i in $(seq 0 $((n - 1))); do
  ffmpeg -loglevel error -y -i "$tmp/long.png" -vf "crop=$fw:$fh:$((i * fw)):0" -pix_fmt rgb24 "$out/$(printf %02d $((i + 1))).png"
done
echo "wrote $n frames of ${fw}x${fh} to $out"
