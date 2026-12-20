import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import metaPixel from './meta-pixel.js';

const pages = ['index', 'about', 'contact', 'pricing', 'terms', 'privacy', 'refunds'];

// Vercel serves /api in production; this runs the same functions under `npm run dev`.
const devApi = {
  name: 'dev-api',
  configureServer(server) {
    Object.assign(process.env, loadEnv(server.config.mode, server.config.root, ['VITE_RAZORPAY_', 'RAZORPAY_']));
    server.middlewares.use(async (req, res, next) => {
      const name = req.url.match(/^\/api\/(create-order|verify-payment)$/)?.[1];
      if (!name || req.method !== 'POST') return next();
      try {
        let body = '';
        for await (const chunk of req.setEncoding('utf8')) body += chunk;
        const { POST } = await server.ssrLoadModule(`/api/${name}.js`);
        const response = await POST(new Request(`http://localhost${req.url}`, { method: 'POST', body }));
        res.writeHead(response.status, { 'Content-Type': 'application/json' });
        res.end(await response.text());
      } catch (error) {
        next(error);
      }
    });
  },
};

export default defineConfig({
  plugins: [react(), tailwindcss(), devApi, metaPixel],
  build: { rollupOptions: { input: pages.map((page) => `${page}.html`) } },
});
