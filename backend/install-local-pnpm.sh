#!/bin/bash
set -e

echo "🔧 Installing pnpm locally..."

# Install pnpm using npm
npm install -g pnpm@latest

# Verify installation
echo "✅ Verifying pnpm installation..."
pnpm --version

# Install project dependencies
echo "📦 Installing project dependencies..."
pnpm install

# Generate Prisma client
echo "🔨 Generating Prisma client..."
pnpm db:generate

# Run typecheck
echo "🔍 Running type check..."
pnpm typecheck

echo "🎉 Setup completed successfully!"