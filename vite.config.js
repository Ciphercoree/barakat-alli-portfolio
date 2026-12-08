import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';
import { resolve } from 'node:path';

// Dev-only helper: lets tools/cutout.html save processed images into public/img.
const saveAsset = () => ({
  name: 'save-asset',
  apply: 'serve',
  configureServer(server) {
    server.middlewares.use('/__save', (req, res) => {
      const name = new URL(req.url, 'http://x').searchParams.get('name') || '';
      if (req.method !== 'POST' || !/^[a-z0-9-]+\.(png|webp|jpg)$/.test(name)) {
        res.statusCode = 400; return res.end('bad');
      }
      const chunks = [];
      req.on('data', (c) => chunks.push(c));
      req.on('end', () => {
        fs.writeFileSync(path.resolve('public/img', name), Buffer.concat(chunks));
        res.end('ok');
      });
    });
  },
});

export default defineConfig({
  plugins: [saveAsset()],
  build: {
    chunkSizeWarningLimit: 800,
    rollupOptions: {
      input: { main: resolve('index.html'), resume: resolve('resume.html') },
    },
  },
});
