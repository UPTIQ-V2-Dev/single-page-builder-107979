#!/usr/bin/env node
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('Setting up backend dependencies...');

try {
  // First, try installing pnpm globally using npm
  console.log('Step 1: Installing pnpm globally via npm...');
  execSync('npm install -g pnpm@latest', { stdio: 'inherit' });
  
  console.log('Step 2: Verifying pnpm installation...');
  execSync('pnpm --version', { stdio: 'inherit' });
  
  console.log('Step 3: Installing project dependencies...');
  execSync('pnpm install', { stdio: 'inherit' });
  
  console.log('Step 4: Generating Prisma client...');
  execSync('pnpm db:generate', { stdio: 'inherit' });
  
  console.log('Step 5: Running typecheck...');
  execSync('pnpm typecheck', { stdio: 'inherit' });
  
  console.log('✅ Backend setup completed successfully!');
  
} catch (error) {
  console.error('❌ Error during pnpm setup:', error.message);
  console.log('\n🔄 Trying fallback approach with npm...');
  
  try {
    // Fallback: use npm instead
    console.log('Step 1: Installing dependencies with npm...');
    execSync('npm install', { stdio: 'inherit' });
    
    console.log('Step 2: Generating Prisma client...');
    execSync('npm run db:generate', { stdio: 'inherit' });
    
    console.log('Step 3: Running typecheck...');
    execSync('npm run typecheck', { stdio: 'inherit' });
    
    console.log('✅ Backend setup completed successfully with npm!');
    
  } catch (npmError) {
    console.error('❌ npm fallback failed:', npmError.message);
    console.log('\n💡 Manual setup required. Please run:');
    console.log('1. npm install');
    console.log('2. npm run db:generate');
    console.log('3. npm run typecheck');
    process.exit(1);
  }
}