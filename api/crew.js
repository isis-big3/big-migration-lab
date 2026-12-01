// On Vercel, this file answers /api/crew (locally, server.js does the same job).
const { readCrew } = require('../lib/crew')

module.exports = (req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.end(JSON.stringify(readCrew()))
}
