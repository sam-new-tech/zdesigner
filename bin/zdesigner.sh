#!/usr/bin/env bash
set -e
DIR="$(cd "$(dirname "$(readlink -f "$0")")/.." && pwd)"
cd "$DIR"
export CWD="${PWD}"
echo "🚀 Zdesigner — http://localhost:${PORT:-1357}"
npx tsx index.ts
