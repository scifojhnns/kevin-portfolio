#!/usr/bin/env bash
# Step 0: check that git, Node, GitHub CLI and Vercel CLI are installed.
ok=1
for cmd in git node npm gh; do
  if command -v "$cmd" >/dev/null 2>&1; then echo "OK      $cmd"; else echo "MISSING $cmd"; ok=0; fi
done
if command -v vercel >/dev/null 2>&1; then echo "OK      vercel"; else
  echo "MISSING vercel  ->  npm install -g vercel"; ok=0; fi
[ $ok -eq 1 ] && echo "All tools ready." || { echo "Install the missing tools, then run this again."; exit 1; }
