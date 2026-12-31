import { defineConfig } from 'vite';
import { render } from './build/render.js';
import { site } from './data/site.js';

const portfolio = {
  name: 'portfolio-content',
  transformIndexHtml: { order: 'pre', handler: render },
  generateBundle() {
    this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n` });
    this.emitFile({
      type: 'asset',
      fileName: 'sitemap.xml',
      source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${site.url}/</loc></url>\n</urlset>\n`,
    });
  },
};

// A relative base lets the build run from a domain root, a GitHub Pages repo or a subfolder.
export default defineConfig({ base: './', plugins: [portfolio], build: { assetsInlineLimit: 0 } });
