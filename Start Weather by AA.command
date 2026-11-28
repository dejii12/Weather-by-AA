#!/bin/zsh
cd "$(dirname "$0")"

if ! command -v node >/dev/null 2>&1; then
  echo "Node.js is needed to run this app. Install it, then open this file again."
  read -k 1 "?Press any key to close..."
  exit 1
fi

if [ ! -d node_modules ]; then
  echo "Setting up the app for the first time..."
  npm install || { read -k 1 "?Setup failed. Press any key to close..."; exit 1; }
fi

npm run dev -- --open
