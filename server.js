import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const app = express()
const root = path.dirname(fileURLToPath(import.meta.url))
const dist = path.join(root, 'dist')
app.use(express.static(dist))
app.get('*', (_req, res) => res.sendFile(path.join(dist, 'index.html')))
const port = process.env.PORT || 3000
app.listen(port, () => console.log(`Jaipur travel site listening on ${port}`))
