#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');

console.log('🔧 Setting up backend with npm (no pnpm required)...\n');

try {
  // Clean up pnpm files if they exist
  console.log('🧹 Cleaning up pnpm-specific files...');
  const pnpmFiles = ['pnpm-lock.yaml'];
  pnpmFiles.forEach(file => {
    if (fs.existsSync(file)) {
      fs.unlinkSync(file);
      console.log(`   Removed ${file}`);
    }
  });
  
  // Keep pnpm-workspace.yaml as it doesn't conflict with npm
  console.log('   Kept pnpm-workspace.yaml (compatible with npm)');

  // Install dependencies with npm
  console.log('\n📦 Installing dependencies with npm...');
  execSync('npm install', { 
    stdio: 'inherit', 
    cwd: process.cwd(),
    env: { ...process.env, npm_config_fund: 'false' }
  });
  console.log('✅ Dependencies installed successfully');

  // Generate Prisma client
  console.log('\n🔨 Generating Prisma client...');
  execSync('npm run db:generate', { 
    stdio: 'inherit', 
    cwd: process.cwd() 
  });
  console.log('✅ Prisma client generated successfully');

  // Run typecheck
  console.log('\n🔍 Running TypeScript type check...');
  execSync('npm run typecheck', { 
    stdio: 'inherit', 
    cwd: process.cwd() 
  });
  console.log('✅ Type check passed successfully');

  console.log('\n🎉 Backend setup completed successfully with npm!');
  console.log('\n🚀 You can now run:');
  console.log('   npm run dev     - Start development server');
  console.log('   npm run build   - Build for production');
  console.log('   npm test        - Run tests');

} catch (error) {
  console.error('\n❌ Setup failed:', error.message);
  
  if (error.message.includes('EACCES') || error.message.includes('permission')) {
    console.log('\n💡 Permission issue detected. Try:');
    console.log('   sudo npm install -g npm@latest');
  } else if (error.message.includes('ENOTFOUND') || error.message.includes('network')) {
    console.log('\n💡 Network issue detected. Check your internet connection.');
  } else if (error.message.includes('prisma')) {
    console.log('\n💡 Prisma issue detected. Make sure your database is properly configured.');
    console.log('   Check your .env file and DATABASE_URL setting.');
  }
  
  console.log('\n🔧 Manual setup steps:');
  console.log('1. npm install');
  console.log('2. npm run db:generate');
  console.log('3. npm run typecheck');
  
  process.exit(1);
}