#!/usr/bin/env node

const https = require('https');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🚀 Bootstrapping backend setup...');

// Install pnpm using corepack if available, otherwise use npm
function installPnpm() {
  try {
    console.log('Trying to enable pnpm via corepack...');
    execSync('corepack enable', { stdio: 'inherit' });
    execSync('corepack prepare pnpm@latest --activate', { stdio: 'inherit' });
    console.log('✅ pnpm enabled via corepack');
    return true;
  } catch (error) {
    console.log('Corepack not available, trying npm global install...');
    try {
      execSync('npm install -g pnpm@latest', { stdio: 'inherit' });
      console.log('✅ pnpm installed globally via npm');
      return true;
    } catch (npmError) {
      console.error('❌ Could not install pnpm:', npmError.message);
      return false;
    }
  }
}

function setupProject() {
  const pnpmInstalled = installPnpm();
  
  if (pnpmInstalled) {
    try {
      console.log('📦 Installing dependencies with pnpm...');
      execSync('pnpm install', { stdio: 'inherit' });
      
      console.log('⚡ Generating Prisma client...');
      execSync('pnpm db:generate', { stdio: 'inherit' });
      
      console.log('🔍 Running typecheck...');
      execSync('pnpm typecheck', { stdio: 'inherit' });
      
      console.log('✅ Backend setup completed successfully with pnpm!');
      return;
    } catch (error) {
      console.error('❌ pnpm setup failed:', error.message);
      console.log('🔄 Falling back to npm...');
    }
  }
  
  // Fallback to npm
  try {
    console.log('📦 Installing dependencies with npm...');
    execSync('npm install', { stdio: 'inherit' });
    
    console.log('⚡ Generating Prisma client...');
    execSync('npm run db:generate', { stdio: 'inherit' });
    
    console.log('🔍 Running typecheck...');
    execSync('npm run typecheck', { stdio: 'inherit' });
    
    console.log('✅ Backend setup completed successfully with npm!');
    
  } catch (error) {
    console.error('❌ Setup failed completely:', error.message);
    console.log('\n💡 Please run these commands manually:');
    console.log('1. npm install');
    console.log('2. npm run db:generate');
    console.log('3. npm run typecheck');
    process.exit(1);
  }
}

setupProject();