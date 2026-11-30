// A tiny web server with no dependencies: no "npm install" needed.
// Run it with:  npm start   then open http://localhost:4000
const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')

const PORT = Number(process.env.PORT) || 4000
const PUBLIC_DIR = path.join(__dirname, 'public')
const CREW_DIR = path.join(__dirname, 'crew')

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
}

// Reads every card in crew/ fresh on each request, so a saved change shows up on refresh.
function readCrew() {
  const cards = []
  for (const file of fs.readdirSync(CREW_DIR).sort()) {
    if (!file.endsWith('.json')) continue
    try {
      const card = JSON.parse(fs.readFileSync(path.join(CREW_DIR, file), 'utf8'))
      cards.push({ ...card, file })
    } catch (err) {
      cards.push({ file, broken: true, error: err.message })
    }
  }
  return cards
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
