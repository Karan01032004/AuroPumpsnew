import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { publicRoutes } from '../src/seo/publicRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

// 1. Export seo-routes.json
const jsonOutput = JSON.stringify(publicRoutes, null, 2);

const targets = [
  path.join(projectRoot, 'src', 'seo', 'seo-routes.json'),
  path.join(projectRoot, 'public', 'seo-routes.json'),
];

targets.forEach(targetPath => {
  const dir = path.dirname(targetPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(targetPath, jsonOutput, 'utf8');
  console.log(`[SEO Catalog] Exported to ${path.relative(projectRoot, targetPath)}`);
});

// Also write to dist/ if dist exists
const distPath = path.join(projectRoot, 'dist', 'seo-routes.json');
if (fs.existsSync(path.dirname(distPath))) {
  fs.writeFileSync(distPath, jsonOutput, 'utf8');
  console.log(`[SEO Catalog] Exported to dist/seo-routes.json`);
}