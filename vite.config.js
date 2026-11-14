
const { defineConfig } = require('vite');
const react = require('@vitejs/plugin-react');

module.exports = defineConfig({
    base: './',
    plugins: [react()],

    server: {
        host: '0.0.0.0',
        port: 5173,

        proxy: {
            '/api': {
                target: 'http://localhost:3000',
                changeOrigin: true
            }
        }
    },

    build: {
        outDir: 'dist',
        emptyOutDir: true
    }
});
