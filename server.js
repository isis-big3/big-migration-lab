// A tiny web server with no dependencies: no "npm install" needed.
// Run it with:  npm start   then open http://localhost:4000
const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')

const { readCrew } = require('./lib/crew')

const PORT = Number(process.env.PORT) || 4000
const PUBLIC_DIR = path.join(__dirname, 'public')

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`)

  if (url.pathname === '/api/crew') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' })
    res.end(JSON.stringify(readCrew()))
    return
  }

  const wanted = url.pathname === '/' ? '/index.html' : url.pathname
  const filePath = path.normalize(path.join(PUBLIC_DIR, wanted))
  if (!filePath.startsWith(PUBLIC_DIR) || !fs.existsSync(filePath)) {
    res.writeHead(404, { 'Content-Type': 'text/plain' })
    res.end('Not found')
    return
  }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(filePath)] || 'application/octet-stream' })
  fs.createReadStream(filePath).pipe(res)
})

server.listen(PORT, () => {
  console.log(`\n  Big 3 Crew Wall is running: http://localhost:${PORT}\n  Press Ctrl+C to stop.\n`)
})
