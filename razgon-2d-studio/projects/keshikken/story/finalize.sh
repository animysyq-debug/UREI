#!/bin/bash
# silent render + mix.wav -> cinema letterbox (top 108 / bottom 132 px) + burned-in subtitles -> final MP4
# usage: story/finalize.sh <video_in> <audio_in> <out.mp4>   (run from projects/keshikken)
set -e
VIN=$1; AIN=$2; OUT=$3; ASS=$(pwd)/story/subtitles.ass
ffmpeg -y -v error -i "$VIN" -i "$AIN" -map 0:v -map 1:a \
  -vf "drawbox=x=0:y=0:w=iw:h=108:color=black:t=fill,drawbox=x=0:y=ih-132:w=iw:h=132:color=black:t=fill,ass=$ASS" \
  -c:v libx264 -preset slow -crf 17 -pix_fmt yuv420p -r 30 -c:a aac -b:a 256k -ar 48000 -shortest -movflags +faststart "$OUT"
