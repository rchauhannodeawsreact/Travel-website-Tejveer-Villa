import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const app = express()
const root = path.dirname(fileURLToPath(import.meta.url))
const dist = path.join(root, 'dist')
const basePath = '/Travel-website-Tejveer-Villa'

app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  next()
})

// Serve the same build at both the GitHub Pages base path and the host root.
app.use(basePath, express.static(dist))
app.use(express.static(dist))

app.get('*', (req, res) => {
  if (req.path.startsWith(`${basePath}/assets/`) || req.path.startsWith('/assets/')) {
    return res.status(404).send('Asset not found')
  }

  res.sendFile(path.join(dist, 'index.html'))
})
const port = process.env.PORT || 3000
app.listen(port, () => console.log(`Jaipur travel site listening on ${port}`))
