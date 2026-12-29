#!/usr/bin/env bash
# Optional. Run after editing the illustrations. Regular builds reuse the checked-in WebP files.
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p build
cd build
node ../neck.cjs
magick neck.png -quality 96 ../../src/course/neck.webp
"${CXX:-c++}" -O3 -std=c++17 ../follicle.cpp -o follicle
for pair in "0 1700" "1 512" "2 512" "3 1250"; do
  read -r mode size <<< "$pair"
  ./follicle "$mode" "$size" | magick -size "${size}x${size}" -depth 8 rgba:- \
    -quality 91 "../../src/simulation/a${mode}.webp"
done
