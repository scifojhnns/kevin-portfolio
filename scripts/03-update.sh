#!/usr/bin/env bash
# Step 3 (every time you change the site): commit and push. Vercel redeploys on its own.
# Usage: bash scripts/03-update.sh "message"
set -euo pipefail
cd "$(dirname "$0")/.."
git add -A
git commit -m "${1:-Update portfolio}" || { echo "No changes."; exit 0; }
git push
echo "Pushed. Vercel will deploy in about a minute."
