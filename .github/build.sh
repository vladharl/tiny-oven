#!/usr/bin/env bash
# The site as served: the code sits in a folder named after its commit, so a
# browser never mixes an old file with a new one.
set -euo pipefail
out="$1"
version=$(git rev-parse HEAD)
rm -rf "$out"
mkdir -p "$out/$version"
cp -R src "$out/$version/src"
sed -e "s|\"src/|\"$version/src/|g" -e "s|data-version=\"\"|data-version=\"$version\"|" index.html > "$out/index.html"
printf '{"version":"%s"}\n' "$version" > "$out/version.json"
