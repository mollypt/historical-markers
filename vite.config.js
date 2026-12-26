import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
    plugins: [
        sveltekit({
            adapter: adapter({
                pages: 'build',
                assets: 'build'
            }),
            paths: {
                base: process.env.BASE_PATH || ''
            }
        })
    ],
    resolve: {
        dedupe: ['d3-selection', 'd3-transition']
    },
    build: {
        sourcemap: true,
        minify: false
    }
});