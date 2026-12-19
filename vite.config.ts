import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {copyFileSync, mkdirSync, writeFileSync} from 'fs';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';
import {generateRobotsTxt, generateSitemapXml} from './src/lib/sitemap';

function seoStaticFilesPlugin(): Plugin {
  const emitSeoFiles = (outDir: string) => {
    mkdirSync(outDir, {recursive: true});
    writeFileSync(path.join(outDir, 'sitemap.xml'), generateSitemapXml());
    writeFileSync(path.join(outDir, 'robots.txt'), generateRobotsTxt());
  };

  return {
    name: 'seo-static-files',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url?.split('?')[0];
        if (url === '/sitemap.xml') {
          res.setHeader('Content-Type', 'application/xml; charset=utf-8');
          res.end(generateSitemapXml());
          return;
        }
        if (url === '/robots.txt') {
          res.setHeader('Content-Type', 'text/plain; charset=utf-8');
          res.end(generateRobotsTxt());
          return;
        }
        next();
      });
    },
    closeBundle() {
      emitSeoFiles(path.resolve(__dirname, 'dist'));
    },
  };
}

export default defineConfig(() => {
  return {
    appType: 'spa',
    plugins: [
      react(),
      tailwindcss(),
      seoStaticFilesPlugin(),
      {
        name: 'spa-fallback-404',
        closeBundle() {
          copyFileSync(path.resolve(__dirname, 'dist/index.html'), path.resolve(__dirname, 'dist/404.html'));
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
