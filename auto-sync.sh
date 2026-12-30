#!/usr/bin/env bash
# ==============================================================================
# Isayat Hossain Khan (IHK) Portfolio — 1-Step Auto-Sync & Deploy Script
# Syncs all 5 subpages from index.html, validates app.js, commits & pushes to
# GitHub `main` (which auto-deploys to BOTH GitHub Pages & Netlify!).
# ==============================================================================
set -euo pipefail
cd "$(dirname "$0")"

echo "1/4 · Synchronizing 5 multi-page HTML portals from index.html..."
python3 - << 'PY'
import pathlib, re
root = pathlib.Path(".")
src = (root / "index.html").read_text(encoding="utf-8")
pages = [
    ("mascot.html", "mascot", "Playable Cartoon Studio Game, 360° Mascot & AI Manager | Isayat Hossain Khan (IHK)"),
    ("projects.html", "apps", "5-Act Story, FishMingo e-Commerce & Mojanko Game | Isayat Hossain Khan (IHK)"),
    ("analytics.html", "analytics", "Live Power BI & Excel VBA Analytics Command Center | Isayat Hossain Khan (IHK)"),
    ("experience.html", "career", "Career, Cinema Reels, Piano & 346+ Creative Works | Isayat Hossain Khan (IHK)"),
    ("cv.html", "cv", "Updated One-Page CV, Trophies, 20 Licenses & Contact | Isayat Hossain Khan (IHK)"),
]
for fname, pid, title in pages:
    out = re.sub(r"<title>.*?</title>", f"<title>{title}</title>", src, count=1)
    out = out.replace(
        '<link rel="canonical" href="https://isayat-ihk.netlify.app/" />',
        f'<link rel="canonical" href="https://isayat-ihk.netlify.app/{fname}" />',
        1
    )
    out = out.replace(
        '<body class="multipage-mode" data-active-page="overview">',
        f'<body class="multipage-mode" data-active-page="{pid}">\n  <script>window.__INITIAL_PAGE__ = "{pid}";</script>',
        1
    )
    (root / fname).write_text(out, encoding="utf-8")
    print(f"   ✓ {fname}")
PY

echo "2/4 · Validating JavaScript syntax..."
if [ -x /System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc ]; then
  for jsf in app.js studio-3d-game.js v8-starwars-vr.js; do
    if [ -f "$jsf" ]; then
      OUT=$(/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc -e "load('$jsf');" 2>&1 || true)
      if echo "$OUT" | grep -q "SyntaxError"; then
        echo "$OUT"
        exit 1
      fi
      echo "   ✓ $jsf syntax clean"
    fi
  done
fi

if [ "${1:-}" = "--build-only" ]; then
  echo "Done (--build-only)."
  exit 0
fi

MSG="${1:-chore: auto-sync portfolio code & assets}"
echo "3/4 · Committing changes ($MSG)..."
git add -A
if ! git diff --cached --quiet; then
  git commit -m "$MSG"
else
  echo "   (Working tree already clean)"
fi

echo "4/4 · Pushing to GitHub origin/main (triggers automatic GitHub Pages + Netlify deploy)..."
git push origin main
echo "🚀 Done! Both https://isayat-ihk.netlify.app/ and https://isayathossaink.github.io/isayat-ihk/ update automatically."
