#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('Setting up project with npm...');

try {
  // Remove pnpm-specific files if they exist
  const filesToRemove = ['pnpm-lock.yaml', 'pnpm-workspace.yaml'];
  filesToRemove.forEach(file => {
    if (fs.existsSync(file)) {
      fs.unlinkSync(file);
      console.log(`Removed ${file}`);
    }
  });

  // Install dependencies
  console.log('Installing dependencies with npm...');
  execSync('npm install', { stdio: 'inherit', cwd: process.cwd() });
  console.log('Dependencies installed successfully');

  // Generate Prisma client
  console.log('Generating Prisma client...');
  execSync('npm run db:generate', { stdio: 'inherit', cwd: process.cwd() });
  console.log('Prisma client generated successfully');

  // Run typecheck
  console.log('Running typecheck...');
  execSync('npm run typecheck', { stdio: 'inherit', cwd: process.cwd() });
  console.log('Typecheck passed successfully');

  console.log('Project setup complete!');

} catch (error) {
  console.error('Error during setup:', error.message);
  
  // If it's a Prisma generation error, show more helpful info
  if (error.message.includes('prisma')) {
    console.log('\nThis might be a Prisma client generation issue.');
    console.log('Make sure the database is connected and the schema is valid.');
  }
  
  process.exit(1);
}