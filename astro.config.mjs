import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
    output: 'server',
    adapter: vercel({
        webAnalytics: {
            enabled: true,
        },
        speedInsights: {
            enabled: true,
        }
    }),
    integrations: [react(), tailwind()],
    vite: {
        ssr: {
            noExternal: ['@dnd-kit/core', '@dnd-kit/sortable', '@dnd-kit/utilities']
        }
    }
});
