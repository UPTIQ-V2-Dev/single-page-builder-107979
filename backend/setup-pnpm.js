#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🔧 Setting up pnpm and backend dependencies...\n');

async function setupPnpm() {
    try {
        // Check if pnpm is already installed
        console.log('⚡ Checking if pnpm is available...');
        try {
            execSync('pnpm --version', { stdio: 'pipe' });
            console.log('✅ pnpm is already installed');
        } catch (error) {
            console.log('❌ pnpm not found, installing...');
            
            // Install pnpm globally using npm
            console.log('📦 Installing pnpm globally...');
            execSync('npm install -g pnpm@latest', { stdio: 'inherit' });
            console.log('✅ pnpm installed successfully');
        }

        // Install project dependencies
        console.log('\n📥 Installing project dependencies...');
        execSync('pnpm install', { stdio: 'inherit' });
        console.log('✅ Dependencies installed');

        // Generate Prisma client
        console.log('\n🔨 Generating Prisma client...');
        execSync('pnpm db:generate', { stdio: 'inherit' });
        console.log('✅ Prisma client generated');

        // Run typecheck
        console.log('\n🔍 Running TypeScript type check...');
        execSync('pnpm typecheck', { stdio: 'inherit' });
        console.log('✅ Type checking passed');

        console.log('\n🎉 Backend setup completed successfully!');

    } catch (error) {
        console.error('\n❌ Setup failed with error:', error.message);
        
        console.log('\n🔄 Trying fallback approach with npm...');
        
        try {
            console.log('📥 Installing dependencies with npm...');
            execSync('npm install', { stdio: 'inherit' });
            
            console.log('🔨 Generating Prisma client with npm...');
            execSync('npm run db:generate', { stdio: 'inherit' });
            
            console.log('🔍 Running type check with npm...');
            execSync('npm run typecheck', { stdio: 'inherit' });
            
            console.log('\n🎉 Backend setup completed with npm fallback!');
            
        } catch (npmError) {
            console.error('\n💥 Both pnpm and npm setup failed');
            console.error('pnpm error:', error.message);
            console.error('npm error:', npmError.message);
            
            console.log('\n🛠️  Manual setup required:');
            console.log('1. Install pnpm: npm install -g pnpm');
            console.log('2. Install dependencies: pnpm install');
            console.log('3. Generate Prisma client: pnpm db:generate');
            console.log('4. Run type check: pnpm typecheck');
            
            process.exit(1);
        }
    }
}

setupPnpm();