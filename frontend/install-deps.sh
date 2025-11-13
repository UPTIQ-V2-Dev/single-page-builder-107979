#!/bin/bash

# Check if pnpm exists, if not use npm
if command -v pnpm &> /dev/null; then
    echo "Using pnpm..."
    pnpm install
else
    echo "pnpm not found, using npm..."
    npm install
fi