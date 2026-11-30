// The "robot reviewer". Runs with:  npm test
// GitHub runs this on every pull request too, and shows a green tick or a red cross.
const fs = require('node:fs')
const path = require('node:path')

const CREW_DIR = path.join(__dirname, '..', 'crew')
const COLOURS = ['orange', 'blue', 'purple', 'green', 'pink', 'yellow']
const REQUIRED = ['name', 'role', 'emoji', 'colour', 'message']
const MAX_MESSAGE = 140

let problems = 0
const fail = (file, msg) => {
  problems++
  console.log(`  ✗ ${file}: ${msg}`)
}

const files = fs.readdirSync(CREW_DIR).filter((f) => f.endsWith('.json'))
console.log(`\nChecking ${files.length} crew card(s)...\n`)

for (const file of files) {
  const before = problems

  if (!/^[a-z0-9]+(-[a-z0-9]+)*\.json$/.test(file)) {
    fail(file, 'file name must be lowercase letters, numbers and dashes, e.g. "jane-tan.json"')
  }

  let card
  try {
    card = JSON.parse(fs.readFileSync(path.join(CREW_DIR, file), 'utf8'))
  } catch (err) {
    fail(file, `this isn't valid JSON (${err.message}). Look for a missing comma or quote.`)
    continue
  }

  for (const key of REQUIRED) {
    if (typeof card[key] !== 'string' || card[key].trim() === '') {
      fail(file, `"${key}" is missing or empty`)
    }
  }
  if (card.colour && !COLOURS.includes(card.colour)) {
    fail(file, `"colour" must be one of: ${COLOURS.join(', ')} (got "${card.colour}")`)
  }
  if (typeof card.message === 'string' && card.message.length > MAX_MESSAGE) {
    fail(file, `"message" is ${card.message.length} characters; keep it to ${MAX_MESSAGE} or fewer`)
  }

  if (problems === before) console.log(`  ✓ ${file}`)
}

if (problems > 0) {
  console.log(`\n${problems} problem(s) found. Fix them and run "npm test" again.\n`)
  process.exit(1)
}
console.log('\nAll cards look good!\n')
