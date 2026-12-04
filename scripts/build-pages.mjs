import { execSync } from 'child_process';
import { copyFileSync, cpSync, existsSync, rmSync, writeFileSync } from 'fs';
import path from 'path';

console.log('🚀 Building Neon Rider 3D for GitHub Pages...');
execSync('npm run build', { stdio: 'inherit' });

const distDir = path.resolve('dist');
const docsDir = path.resolve('docs');

// Remove temporary AI Studio upload artifacts so they are not published publicly
const aistudioAssets = path.join(distDir, 'assets', 'aistudio');
if (existsSync(aistudioAssets)) {
  rmSync(aistudioAssets, { recursive: true, force: true });
  console.log('🧹 Removed temporary assets/aistudio from dist/');
}

// Ensure .nojekyll exists so GitHub Pages serves all static files and folders as-is
writeFileSync(path.join(distDir, '.nojekyll'), '');

// Provide 404.html fallback for GitHub Pages static routing
const indexHtml = path.join(distDir, 'index.html');
const fallbackHtml = path.join(distDir, '404.html');
if (existsSync(indexHtml)) {
  copyFileSync(indexHtml, fallbackHtml);
}

// Also mirror the clean build into ./docs so "Deploy from a branch -> main -> /docs" works out of the box
if (existsSync(docsDir)) {
  rmSync(docsDir, { recursive: true, force: true });
}
cpSync(distDir, docsDir, { recursive: true });

console.log('✅ GitHub Pages build ready in ./dist and ./docs');
