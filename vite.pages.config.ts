import { copyFileSync, cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/postcss';
import { defineConfig } from 'vite';

const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1];

// Only publish images referenced by the daily gallery. Preserve other public URLs.
function copyDashboardAssets(out: string) {
  const source = resolve('public');
  const manifest = JSON.parse(readFileSync(join(source, 'tietu-data.json'), 'utf8'));
  const images = new Set<string>();
  for (const day of manifest.days) {
    for (const item of day.items) {
      for (const url of item.images ?? []) {
        if (!url.startsWith('tietu/')) continue;
        const path = url.split(/[?#]/, 1)[0];
        if (path.includes('\\') || path.split('/').some((part: string) => !part || part === '.' || part === '..')) {
          throw new Error('Invalid gallery path: ' + path);
        }
        images.add(path);
        const thumb = path.replace(/^tietu\//, 'tietu/thumbs/').replace(/\.[^.]+$/, '.jpg');
        if (existsSync(join(source, thumb))) images.add(thumb);
      }
    }
  }
  cpSync(source, out, { recursive: true, filter: path => path !== join(source, 'tietu') });
  for (const path of images) {
    const target = join(out, path);
    mkdirSync(dirname(target), { recursive: true });
    copyFileSync(join(source, path), target);
  }
  const bytes = readdirSync(out, { recursive: true, withFileTypes: true })
    .filter(entry => entry.isFile())
    .reduce((sum, entry) => sum + statSync(join(entry.parentPath, entry.name)).size, 0);
  console.log('Pages: ' + images.size + ' gallery files, ' + (bytes / 1e6).toFixed(1) + ' MB total');
  if (bytes >= 900_000_000) throw new Error('Pages build exceeds the 900 MB safety budget. Review media before deploying.');
}

export default defineConfig({
  base: repositoryName ? `/${repositoryName}/` : '/',
  css: { postcss: { plugins: [tailwindcss()] } },
  plugins: [
    react(),
    {
      name: 'dashboard-pages-assets',
      apply: 'build',
      writeBundle(options) {
        if (!options.dir) throw new Error('Missing Pages output directory');
        copyDashboardAssets(resolve(options.dir));
      },
    },
  ],
  build: { outDir: 'dist-pages', emptyOutDir: true, copyPublicDir: false },
});
