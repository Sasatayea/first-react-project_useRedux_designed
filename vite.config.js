import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'

// Custom plugin to handle movie API requests
const movieApiPlugin = () => ({
  name: 'movie-api',
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      const moviesPath = path.resolve(__dirname, 'src/data/movies.json')

      if (req.url.startsWith('/api/movies')) {
        const method = req.method
        const urlParts = req.url.split('/')
        const id = urlParts[3]

        // Helper to read data
        const getData = () => JSON.parse(fs.readFileSync(moviesPath, 'utf-8'))
        // Helper to write data
        const saveData = (data) => fs.writeFileSync(moviesPath, JSON.stringify(data, null, 2))

        if (method === 'GET') {
          const data = getData()
          if (!id) {
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify(data.movies))
          } else {
            const movie = data.movies.find(m => String(m.id) === String(id))
            if (movie) {
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify(movie))
            } else {
              res.statusCode = 404
              res.end(JSON.stringify({ error: 'Movie not found' }))
            }
          }
          return
        }

        if (method === 'DELETE' && id) {
          const data = getData()
          data.movies = data.movies.filter(m => String(m.id) !== String(id))
          saveData(data)
          res.statusCode = 204
          res.end()
          return
        }

        if (method === 'PUT' && id) {
          let body = ''
          req.on('data', chunk => { body += chunk })
          req.on('end', () => {
            const updatedMovie = JSON.parse(body)
            const data = getData()
            const index = data.movies.findIndex(m => String(m.id) !== String(id))
            // Wait, findIndex should match the id
            const targetIndex = data.movies.findIndex(m => String(m.id) === String(id))
            
            if (targetIndex !== -1) {
              data.movies[targetIndex] = { ...data.movies[targetIndex], ...updatedMovie }
              saveData(data)
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify(data.movies[targetIndex]))
            } else {
              res.statusCode = 404
              res.end(JSON.stringify({ error: 'Movie not found' }))
            }
          })
          return
        }
      }
      next()
    })
  }
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), movieApiPlugin()],
})
