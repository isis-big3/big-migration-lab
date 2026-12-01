// Reads every card in crew/. Shared by the local server (server.js) and Vercel (api/crew.js).
const fs = require('node:fs')
const path = require('node:path')

const CREW_DIR = path.join(__dirname, '..', 'crew')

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

module.exports = { readCrew }
