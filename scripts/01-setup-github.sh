#!/usr/bin/env bash
# Step 1: create a GitHub repo from this folder and push the first commit.
# Usage: bash scripts/01-setup-github.sh [repo-name] [public|private]
set -euo pipefail
cd "$(dirname "$0")/.."

REPO="${1:-data-analyst-portfolio}"
VIS="${2:-public}"

gh auth status >/dev/null 2>&1 || gh auth login

[ -d .git ] || git init -b main
git add -A
git commit -m "Initial portfolio site" 2>/dev/null || echo "Nothing new to commit."

if git remote get-url origin >/dev/null 2>&1; then
  git push -u origin main
else
  gh repo create "$REPO" "--$VIS" --source=. --remote=origin --push
fi
echo "Repo ready: $(git remote get-url origin)"
