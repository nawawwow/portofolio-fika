import process from 'node:process';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const rawSiteUrl =
  process.env.VITE_SITE_URL ||
  process.env.VERCEL_PROJECT_PRODUCTION_URL ||
  'https://fika-qoshdina.nawawwow.my.id';

const siteUrl = rawSiteUrl.startsWith('http')
  ? rawSiteUrl.replace(/\/+$/, '')
  : `https://${rawSiteUrl.replace(/\/+$/, '')}`;

function injectSiteUrlPlugin() {
  return {
    name: 'inject-site-url',
    transformIndexHtml(html) {
      return html.replaceAll('%SITE_URL%', siteUrl);
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), injectSiteUrlPlugin()],
});
