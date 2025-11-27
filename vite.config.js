import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/js/app.jsx'],
            refresh: true,
        }),
        react(),
    ],
    server: {
        host: '127.0.0.1', 
        port: 5173,
        strictPort: true, 
        hmr: {
            protocol: 'ws',
            host: '127.0.0.1',
            clientPort: 5173, // Ensures correct client WebSocket connection
        },
        historyApiFallback: true, // Helps with React Router navigation issues
        proxy: {
            '/api': {
                target: 'http://127.0.0.1:8000',
                changeOrigin: true,
                secure: false,
                rewrite: (path) => path.replace(/^\/api/, ''), // Remove /api prefix
            },
        },
    },
});
