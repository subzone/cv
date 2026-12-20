import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Content-Security-Policy injected into index.html for production builds only
// (the dev server needs inline scripts for React Fast Refresh).
const csp = {
  'default-src': ["'self'"],
  'base-uri': ["'self'"],
  'object-src': ["'none'"],
  'script-src': ["'self'"],
  'style-src': ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
  'font-src': ["'self'", 'https://fonts.gstatic.com'],
  'img-src': ["'self'", 'data:', 'https:'],
  // webchat.botframework.com: /chatbot embed
  'frame-src': ["'self'", 'https://www.youtube.com', 'https://www.youtube-nocookie.com', 'https://webchat.botframework.com'],
  // api.emailjs.com: contact form
  'connect-src': ["'self'", 'https://api.emailjs.com'],
};

const cspPlugin = () => ({
  name: 'inject-csp',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler: () => [
      {
        tag: 'meta',
        attrs: {
          'http-equiv': 'Content-Security-Policy',
          content: Object.entries(csp).map(([k, v]) => `${k} ${v.join(' ')}`).join('; '),
        },
        injectTo: 'head-prepend',
      },
    ],
  },
});

export default defineConfig({
  plugins: [react(), cspPlugin()],
  build: { outDir: 'build' },
  server: { port: 3000 },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
    reporters: ['default', 'junit'],
    outputFile: { junit: 'junit.xml' },
  },
});
