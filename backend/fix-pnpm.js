#!/usr/bin/env node

const { spawn, execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Attempting to fix pnpm ENOENT error...\n');

async function fixPnpmIssue() {
    try {
        // Try to install pnpm using npm
        console.log('📦 Installing pnpm globally using npm...');
        
        const installProcess = spawn('npm', ['install', '-g', 'pnpm@latest'], {
            stdio: 'inherit',
            shell: true
        });
        
        installProcess.on('close', (code) => {
            if (code === 0) {
                console.log('✅ pnpm installation completed');
                
                // Now try to run the pnpm commands
                runPnpmCommands();
            } else {
                console.log('❌ pnpm installation failed, falling back to npm');
                runNpmCommands();
            }
        });
        
        installProcess.on('error', (error) => {
            console.log('❌ Error installing pnpm:', error.message);
            console.log('🔄 Falling back to npm...');
            runNpmCommands();
        });
        
    } catch (error) {
        console.error('💥 Failed to fix pnpm issue:', error.message);
        console.log('🔄 Falling back to npm...');
        runNpmCommands();
    }
}

function runPnpmCommands() {
    try {
        console.log('\n📥 Installing dependencies with pnpm...');
        execSync('pnpm install', { stdio: 'inherit' });
        
        console.log('🔨 Generating Prisma client...');
        execSync('pnpm db:generate', { stdio: 'inherit' });
        
        console.log('🔍 Running TypeScript check...');
        execSync('pnpm typecheck', { stdio: 'inherit' });
        
        console.log('\n🎉 All commands completed successfully with pnpm!');
        
    } catch (error) {
        console.error('❌ pnpm commands failed:', error.message);
        console.log('🔄 Falling back to npm...');
        runNpmCommands();
    }
}

function runNpmCommands() {
    try {
        console.log('\n📥 Installing dependencies with npm...');
        execSync('npm install', { stdio: 'inherit' });
        
        console.log('🔨 Generating Prisma client...');
        execSync('npm run db:generate', { stdio: 'inherit' });
        
        console.log('🔍 Running TypeScript check...');
        execSync('npm run typecheck', { stdio: 'inherit' });
        
        console.log('\n🎉 All commands completed successfully with npm!');
        
    } catch (error) {
        console.error('💥 npm commands also failed:', error.message);
        console.log('\n🛠️  Manual intervention required.');
        console.log('Please check your Node.js and npm installation.');
        process.exit(1);
    }
}

fixPnpmIssue();