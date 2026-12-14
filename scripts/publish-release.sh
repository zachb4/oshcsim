#!/usr/bin/env bash
# Uploads a model's download files to a GitHub release, which is where the site's download buttons point.
# Usage: scripts/publish-release.sh <tag> "<release title>" <file> [file ...]
# Example: scripts/publish-release.sh edt-v6-v10 "Clamshell thoracotomy simulator (top v6, bottom v10)" release/oshcsim-edt-v6-v10.zip release/oshcsim-edt-poster-2024.pdf
# The tag and file names must match the `tag:` and `file:` lines in the model's Markdown file.
set -euo pipefail
tag="$1"; title="$2"; shift 2
if gh release view "$tag" >/dev/null 2>&1; then
  gh release upload "$tag" "$@" --clobber
else
  gh release create "$tag" "$@" --title "$title" --notes "Print files for $title. Licensed CC BY-NC-SA 4.0. See https://oshcsim.com/models/ for setup notes."
fi
