#!/bin/bash
# Copies the game (only what players need) into www/, which the iOS app bundles.
set -e
cd "$(dirname "$0")/.."
rm -rf www && mkdir -p www
cp -R index.html manifest.json css js data icons www/
[ -d assets ] && cp -R assets www/ || true
echo "www/ ready: $(find www -type f | wc -l) files, $(du -sh www | cut -f1)"
