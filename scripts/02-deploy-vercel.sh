#!/usr/bin/env bash
# Step 2: link the folder to Vercel and deploy.
# First run:  bash scripts/02-deploy-vercel.sh        (preview deploy + links project)
# Production: bash scripts/02-deploy-vercel.sh --prod
set -euo pipefail
cd "$(dirname "$0")/.."

command -v vercel >/dev/null 2>&1 || npm install -g vercel
vercel whoami >/dev/null 2>&1 || vercel login

[ -d .vercel ] || vercel link --yes

# Connect the GitHub repo so every push to main deploys automatically.
if git remote get-url origin >/dev/null 2>&1; then
  vercel git connect "$(git remote get-url origin)" --yes || echo "Git connect skipped (connect it in the Vercel dashboard if needed)."
fi

if [ "${1:-}" = "--prod" ]; then vercel deploy --prod; else vercel deploy; fi
