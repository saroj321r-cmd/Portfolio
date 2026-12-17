import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { getCodingProfilesData } from './server/codingProfilesService.js';

function codingProfilesApiPlugin() {
  const attachMiddleware = (server) => {
    server.middlewares.use('/api/coding-profiles', async (req, res, next) => {
      if (req.method !== 'GET') {
        return next();
      }
      try {
        const url = new URL(req.url, 'http://localhost');
        const forceRefresh = url.searchParams.get('refresh') === 'true';
        const data = await getCodingProfilesData(forceRefresh);
        res.setHeader('Content-Type', 'application/json');
        res.statusCode = 200;
        res.end(JSON.stringify(data));
      } catch (err) {
        res.setHeader('Content-Type', 'application/json');
        res.statusCode = 500;
        res.end(JSON.stringify({ error: err.message || 'Internal Server Error' }));
      }
    });
  };

  return {
    name: 'coding-profiles-api',
    configureServer: attachMiddleware,
    configurePreviewServer: attachMiddleware,
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), codingProfilesApiPlugin()],
});
