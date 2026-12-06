import { useState, useEffect } from 'react'
import styled from 'styled-components'
import { createCards } from '../utils/gameUtils'
import ScoreForm from './ScoreForm'
import scoresService from '../services/scores'

const Container = styled.section`
  width: 100%;
  max-width: 480px;
  min-width: 0;
  margin: 0 auto;
  padding: 0;
  text-align: center;
`

const Title = styled.h2`
  color: #6d28d9;
  font-size: 32px;
  margin-top: 0;
`

const GameInfo = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
  font-weight: bold;
`

const Board = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
`

const Card = styled.button`
  aspect-ratio: 1;
  min-width: 0;
  border: none;
  border-radius: 12px;
  font-size: clamp(20px, 6vw, 36px);
  cursor: pointer;

  background-color: ${({ $matched, $flipped }) =>
    $matched ? '#dcfce7' :
    $flipped ? '#ffffff' : '#7c3aed'};

  color: ${({ $flipped }) =>
    $flipped ? '#333' : '#ffffff'};

  &:hover:not(:disabled) {
    opacity: 0.85;
  }

  &:disabled {
    cursor: default;
  }
`

const Button = styled.button`
  background-color: #7c3aed;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 12px 24px;
  margin-top: 24px;
  font-size: 16px;
  cursor: pointer;

  &:hover {
    background-color: #6d28d9;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`

const WinMessage = styled.p`
  color: #15803d;
  font-size: 20px;
  font-weight: bold;
`

function MemoryGame({ onScoreSaved }) {
  const [cards, setCards] = useState(createCards)
  const [flippedCards, setFlippedCards] = useState([])
  const [matchedCards, setMatchedCards] = useState([])
  const [attempts, setAttempts] = useState(0)
  const [isSaving, setIsSaving] = useState(false)
  const [isSaved, setIsSaved] = useState(false)
  const [error, setError] = useState('')

  const isWon = matchedCards.length === cards.length

  useEffect(() => {
    if (flippedCards.length !== 2) return

    const timer = setTimeout(() => {
      setFlippedCards([])
    }, 800)

    return () => clearTimeout(timer)
  }, [flippedCards])

  function handleCardClick(card) {
    if (
      flippedCards.length === 2 ||
      flippedCards.includes(card.id) ||
      matchedCards.includes(card.id)
    ) {
      return
    }

    if (flippedCards.length === 0) {
      setFlippedCards([card.id])
      return
    }

    const firstCard = cards.find(
      item => item.id === flippedCards[0]
    )

    setAttempts(previous => previous + 1)

    if (firstCard.symbol === card.symbol) {
      setMatchedCards(previous => [
        ...previous,
        firstCard.id,
        card.id
      ])

      setFlippedCards([])
    } else {
      setFlippedCards([firstCard.id, card.id])
    }
  }

  async function handleSaveScore(playerName) {
    if (!isWon || isSaving || isSaved) return

    setIsSaving(true)
    setError('')

    try {
      await scoresService.createScore(
        playerName,
        attempts
      )

      setIsSaved(true)
      onScoreSaved()
    } catch (error) {
      setError(
        error.response?.data?.error ||
        'Failed to save score. Please try again.'
      )
    } finally {
      setIsSaving(false)
    }
  }

  function restartGame() {
    if (isSaving) return

    setCards(createCards())
    setFlippedCards([])
    setMatchedCards([])
    setAttempts(0)

    setIsSaved(false)
    setError('')
  }

  return (
    <Container>
      <Title>Memory Game</Title>

      <GameInfo>
        <span>Attempts: {attempts}</span>
        <span>
          Pairs: {matchedCards.length / 2}/{cards.length / 2}
        </span>
      </GameInfo>

      <Board>
        {cards.map(card => {
          const isMatched = matchedCards.includes(card.id)

          const isFlipped =
            flippedCards.includes(card.id) || isMatched

          return (
            <Card
              key={card.id}
              $flipped={isFlipped}
              $matched={isMatched}
              disabled={
                isFlipped || flippedCards.length === 2
              }
              onClick={() => handleCardClick(card)}
              aria-label={
                isFlipped ? card.symbol : 'Hidden card'
              }
            >
              {isFlipped ? card.symbol : '?'}
            </Card>
          )
        })}
      </Board>

      {isWon && (
        <>
          <WinMessage aria-live="polite">
            You won in {attempts} attempts!
          </WinMessage>

          <ScoreForm
            onSave={handleSaveScore}
            isSaving={isSaving}
            isSaved={isSaved}
            error={error}
          />
        </>
      )}

      <Button
        onClick={restartGame}
        disabled={isSaving}
      >
        New Game
      </Button>
    </Container>
  )
}

export default MemoryGame
