#!/bin/bash

# Script to install pnpm and setup dependencies
set -e

echo "🔧 Setting up pnpm and dependencies..."

# Install pnpm using corepack (Node.js built-in tool)
if command -v corepack &> /dev/null; then
    echo "📦 Enabling pnpm via corepack..."
    corepack enable
    corepack prepare pnpm@latest --activate
else
    # Fallback: Install pnpm using npm
    echo "📦 Installing pnpm via npm..."
    npm install -g pnpm
fi

# Verify pnpm is installed
if command -v pnpm &> /dev/null; then
    echo "✅ pnpm is now available"
    pnpm --version
    
    # Install dependencies
    echo "📦 Installing project dependencies..."
    pnpm install
    
    echo "✅ Setup complete!"
else
    echo "❌ pnpm installation failed. Falling back to npm..."
    rm -f pnpm-lock.yaml
    npm install
    echo "✅ Dependencies installed with npm"
fi