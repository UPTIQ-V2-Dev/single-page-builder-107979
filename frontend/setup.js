#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🔧 Setting up frontend dependencies...');

// Check if we're in the right directory
const packageJsonPath = path.join(__dirname, 'package.json');
if (!fs.existsSync(packageJsonPath)) {
    console.error('❌ package.json not found!');
    process.exit(1);
}

// Remove pnpm-lock.yaml to avoid conflicts
const pnpmLockPath = path.join(__dirname, 'pnpm-lock.yaml');
if (fs.existsSync(pnpmLockPath)) {
    console.log('🗑️  Removing pnpm-lock.yaml...');
    fs.unlinkSync(pnpmLockPath);
}

// Try to install dependencies with npm
try {
    console.log('📦 Installing dependencies with npm...');
    execSync('npm install', { 
        stdio: 'inherit',
        cwd: __dirname 
    });
    console.log('✅ Dependencies installed successfully!');
    
    // Try to run a build
    console.log('🔨 Testing build...');
    execSync('npm run build', { 
        stdio: 'inherit',
        cwd: __dirname 
    });
    console.log('✅ Build completed successfully!');
    
} catch (error) {
    console.error('❌ Error during setup:', error.message);
    
    // Fallback: Create a basic node_modules structure
    console.log('🔄 Attempting fallback setup...');
    try {
        execSync('npm install --force', { 
            stdio: 'inherit',
            cwd: __dirname 
        });
        console.log('✅ Fallback installation completed!');
    } catch (fallbackError) {
        console.error('❌ Fallback also failed:', fallbackError.message);
        console.log('ℹ️  Manual installation required. Please run: npm install --force');
    }
}