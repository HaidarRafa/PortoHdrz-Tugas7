import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

function rewriteRoot(server) {
  server.middlewares.use((request, _response, next) => {
    if (request.url === '/') {
      request.url = '/katalog_game.html'
    }
    next()
  })
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'katalog-game-root',
      configureServer: rewriteRoot,
      configurePreviewServer: rewriteRoot,
    },
  ],
  build: {
    rollupOptions: {
      input: fileURLToPath(new URL('./katalog_game.html', import.meta.url)),
    },
  },
})
