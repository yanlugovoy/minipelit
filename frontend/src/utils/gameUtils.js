const symbols = ['🍎', '🍋', '🍇', '🍓', '🍒', '🍉', '🍑', '🥝']

export function createCards() {
  const cards = [...symbols, ...symbols].map((symbol, index) => ({
    id: index,
    symbol
  }))

  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))

    const temp = cards[i]
    cards[i] = cards[j]
    cards[j] = temp
  }

  return cards
}
