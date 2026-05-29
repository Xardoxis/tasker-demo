import express from 'express'
import { save, resolve } from './store.js'

const app = express()
app.use(express.json())

// LSS-3: shorten endpoint
app.post('/shorten', (req, res) => {
  const { url } = req.body
  if (!url) return res.status(400).json({ error: 'url is required' })
  const code = Math.random().toString(36).slice(2, 8)
  save(code, url)
  res.json({ code, short: `/${code}` })
})

// LSS-4: redirect endpoint — not implemented yet.

const port = process.env.PORT ?? 3000
app.listen(port, () => console.log(`link-shortener listening on :${port}`))
