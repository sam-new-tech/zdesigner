#!/usr/bin/env bash
set -e

DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$DIR"

echo ""
echo "  ⚡ Zdesigner — Setup"
echo ""

# ── .env ──────────────────────────────────────────────
if [ -f .env ]; then
  echo "  .env exists — overwrite? [y/N] "
  read -r OVERWRITE
  if [ "$OVERWRITE" != "y" ] && [ "$OVERWRITE" != "Y" ]; then
    echo "  Keeping existing .env"
  else
    write_env=true
  fi
else
  write_env=true
fi

if [ "${write_env}" = true ]; then
  echo ""
  echo "  ── OpenRouter / Anthropic ──"
  echo "  API key (sk-or-v1-...):"
  printf "  "
  read -r API_KEY

  echo "  Base URL [https://openrouter.ai/api]:"
  printf "  "
  read -r BASE_URL
  BASE_URL="${BASE_URL:-https://openrouter.ai/api}"

  echo ""
  echo "  ── Models ──"
  echo "  Main agent model [tencent/hy3:free]:"
  printf "  "
  read -r MAIN_MODEL
  MAIN_MODEL="${MAIN_MODEL:-tencent/hy3:free}"

  echo "  Researcher agent model [$MAIN_MODEL]:"
  printf "  "
  read -r RESEARCH_MODEL
  RESEARCH_MODEL="${RESEARCH_MODEL:-$MAIN_MODEL}"

  echo "  Designer agent model [$MAIN_MODEL]:"
  printf "  "
  read -r DESIGNER_MODEL
  DESIGNER_MODEL="${DESIGNER_MODEL:-$MAIN_MODEL}"

  echo "  Reviewer agent model [$MAIN_MODEL]:"
  printf "  "
  read -r REVIEWER_MODEL
  REVIEWER_MODEL="${REVIEWER_MODEL:-$MAIN_MODEL}"

  cat > .env <<-EOF
ANTHROPIC_API_KEY=${API_KEY}
ANTHROPIC_BASE_URL=${BASE_URL}

# MODEL PER EACH AGENT
RESEACH_AGENT_MODEL_ID=${RESEARCH_MODEL}
DESIGNER_AGENT_MODEL_ID=${DESIGNER_MODEL}
REVIEWER_AGENT_MODEL_ID=${REVIEWER_MODEL}
MAIN_AGENT_MODEL_ID=${MAIN_MODEL}

# WORKING DIR — auto-set to where you run zdesigner
CWD=
EOF

  echo "  ✓ .env created"
fi

# ── Dependencies ──────────────────────────────────────
echo ""
echo "  ── Installing dependencies ──"
npm install

# ── Playwright ─────────────────────────────────────────
echo ""
echo "  ── Installing Playwright browser ──"
npx playwright install chromium 2>/dev/null || echo "  (playwright browser skipped)"

# ── zdesigner command ──────────────────────────────────
echo ""
echo "  ── Setting up zdesigner command ──"
chmod +x bin/zdesigner.sh

TARGET="/usr/local/bin/zdesigner"
if [ -w /usr/local/bin ]; then
  ln -sf "$DIR/bin/zdesigner.sh" "$TARGET"
  echo "  ✓ Installed to $TARGET"
else
  echo "  Need sudo to link to /usr/local/bin"
  sudo ln -sf "$DIR/bin/zdesigner.sh" "$TARGET"
  echo "  ✓ Installed to $TARGET"
fi

# ── Done ───────────────────────────────────────────────
echo ""
echo "  ── Setup complete ──"
echo ""
echo "  Run:  zdesigner"
echo "  Open: http://localhost:1357/index.html"
echo ""
