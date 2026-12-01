const wall = document.getElementById('wall')
const count = document.getElementById('count')
const isLocal = ['localhost', '127.0.0.1'].includes(location.hostname)
document.querySelector('footer').textContent = isLocal
  ? `Running locally at ${location.host}. Edit a card, save, then refresh this page to see it.`
  : `Deployed by Vercel at ${location.host}.`

function el(tag, className, text) {
  const node = document.createElement(tag)
  if (className) node.className = className
  if (text !== undefined) node.textContent = text
  return node
}

async function load() {
  const cards = await fetch('/api/crew').then((r) => r.json())
  wall.replaceChildren()

  for (const card of cards) {
    if (card.broken) {
      const box = el('article', 'card broken')
      box.append(el('p', 'emoji', '🛠️'), el('h2', '', 'This card is broken'))
      box.append(el('p', 'role', card.file), el('p', 'message', card.error))
      wall.append(box)
      continue
    }
    const box = el('article', `card c-${card.colour || 'orange'}`)
    box.append(
      el('p', 'emoji', card.emoji || '🙂'),
      el('h2', '', card.name || '(no name)'),
      el('p', 'role', card.role || ''),
      el('p', 'message', card.message || ''),
      el('p', 'file', `crew/${card.file}`),
    )
    wall.append(box)
  }

  const people = cards.filter((c) => !c.broken && c.file !== 'example.json').length
  count.textContent = people === 1 ? '1 person has added a card' : `${people} people have added a card`
}

load().catch((err) => {
  wall.textContent = `Couldn't load the cards: ${err.message}`
})
