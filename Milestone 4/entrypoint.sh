#!/usr/bin/env bash
set -e

MODE="${AI_MODE:-auto}"
MODE="$(echo "$MODE" | tr '[:upper:]' '[:lower:]')"

GPU_VRAM_MB=0
if command -v nvidia-smi >/dev/null 2>&1; then
  GPU_VRAM_MB=$(nvidia-smi --query-gpu=memory.total --format=csv,noheader,nounits 2>/dev/null | head -n 1 | tr -dc '0-9' || echo 0)
fi
GPU_VRAM_MB="${GPU_VRAM_MB:-0}"

RAM_KB=$(awk '/MemTotal/ {print $2}' /proc/meminfo 2>/dev/null || echo 0)
RAM_GB=$(( RAM_KB / 1024 / 1024 ))

if [ "$MODE" = "auto" ]; then
  if [ "$GPU_VRAM_MB" -ge 12000 ]; then
    MODE="full"
  elif [ "$GPU_VRAM_MB" -ge 4000 ]; then
    MODE="lite"
  elif [ "$RAM_GB" -ge 15 ]; then
    MODE="lite"
  else
    MODE="off"
  fi
fi

export AI_MODE="$MODE"
echo "=================================================="
echo " FreightQuote AI starting"
echo " Detected GPU VRAM : ${GPU_VRAM_MB} MB"
echo " Detected Sys RAM  : ${RAM_GB} GB"
echo " Active AI_MODE    : ${AI_MODE^^}"
echo " APP_KIND          : ${APP_KIND:-Freight}"
echo "=================================================="

exec uvicorn server:app --host 0.0.0.0 --port 8000
