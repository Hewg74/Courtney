import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { VIEWS } from './types';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        port: 3000,
        host: '127.0.0.1',
      },
      plugins: [
        react(),
        {
          name: 'github-pages-routes',
          apply: 'build',
          enforce: 'post',
          generateBundle(_, bundle) {
            // Pages needs real files for direct visits. Reuse Vite's final hashed assets.
            const index = bundle['index.html'];
            if (index?.type !== 'asset') this.error('Missing built index.html');
            for (const view of VIEWS) {
              if (view === 'home') continue;
              this.emitFile({ type: 'asset', fileName: `${view}/index.html`, source: index.source });
            }
            this.emitFile({ type: 'asset', fileName: '404.html', source: index.source });
          },
        },
      ],
      define: {},
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
