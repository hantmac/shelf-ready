#!/bin/bash
# Capture app screens on a simulator with a clean status bar.
# usage: capture.sh <simulator-udid> <bundle-id> <outDir> name:"launch args" [name:"launch args" ...]
# example: capture.sh $SIM com.example.app shots home:"" journal:"-debugOpen journal"
set -euo pipefail
sim=$1; app=$2; out=$3; shift 3
mkdir -p "$out"
xcrun simctl bootstatus "$sim" -b >/dev/null
xcrun simctl status_bar "$sim" override --time 9:41 --dataNetwork wifi --wifiMode active --wifiBars 3 \
  --cellularMode active --cellularBars 4 --batteryState charged --batteryLevel 100 2>/dev/null || true
for spec in "$@"; do
  name=${spec%%:*}; args=${spec#*:}
  xcrun simctl terminate "$sim" "$app" 2>/dev/null || true
  # shellcheck disable=SC2086
  xcrun simctl launch "$sim" "$app" $args >/dev/null
  sleep "${WAIT:-8}"
  # simctl can't always write into protected folders; capture to /tmp first.
  xcrun simctl io "$sim" screenshot "/tmp/shelf-ready-$name.png" >/dev/null 2>&1
  mv "/tmp/shelf-ready-$name.png" "$out/$name.png"
  echo "captured $name"
done
