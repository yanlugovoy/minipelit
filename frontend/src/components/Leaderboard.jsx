import { useState, useEffect } from 'react'
import styled from 'styled-components'
import scoresService from '../services/scores'

const Container = styled.aside`
  background-color: white;
  border-radius: 16px;
  padding: 24px;
  width: 100%;
  min-width: 0;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
`

const Title = styled.h2`
  margin-top: 0;
  color: #6d28d9;
  text-align: center;
`

const Subtitle = styled.p`
  color: #6b7280;
  font-size: 14px;
  text-align: center;
`

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
  font-size: 14px;
`

const TableHeader = styled.th`
  text-align: left;
  padding: 12px 8px;
  color: #6b7280;
  border-bottom: 2px solid #ede9fe;

  &:first-child {
    width: 40px;
  }

  &:last-child {
    width: 80px;
    text-align: right;
  }
`

const TableRow = styled.tr`
  background-color: ${({ $rank }) =>
    $rank === 1 ? '#fef9c3' :
    $rank === 2 ? '#f3f4f6' :
    $rank === 3 ? '#ffedd5' :
    'transparent'};
`

const TableCell = styled.td`
  padding: 12px 8px;
  border-bottom: 1px solid #f3f4f6;
  overflow-wrap: anywhere;

  &:last-child {
    text-align: right;
    color: #6d28d9;
    font-weight: bold;
  }
`

const Message = styled.p`
  text-align: center;
  color: #6b7280;
  padding: 20px 0;
`

const ErrorMessage = styled(Message)`
  color: #dc2626;
`

const RefreshButton = styled.button`
  width: 100%;
  background-color: #ede9fe;
  color: #6d28d9;
  border: none;
  border-radius: 8px;
  padding: 12px;
  margin-top: 20px;
  font-weight: bold;
  cursor: pointer;

  &:hover:not(:disabled) {
    background-color: #ddd6fe;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`

function Leaderboard() {
  const [scores, setScores] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [refreshCount, setRefreshCount] = useState(0)

  useEffect(() => {
    let ignore = false

    async function loadScores() {
      try {
        const data = await scoresService.getScores()

        if (!ignore) {
          setScores(data)
          setError('')
        }
      } catch {
        if (!ignore) {
          setError('Failed to load scores. Please try again.')
        }
      } finally {
        if (!ignore) {
          setIsLoading(false)
        }
      }
    }

    loadScores()

    return () => {
      ignore = true
    }
  }, [refreshCount])

  function handleRefresh() {
    setIsLoading(true)
    setError('')
    setRefreshCount(previous => previous + 1)
  }

  function getRank(index) {
    if (index === 0) return '🥇'
    if (index === 1) return '🥈'
    if (index === 2) return '🥉'

    return index + 1
  }

  return (
    <Container>
      <Title>🏆 Leaderboard</Title>

      <Subtitle>
        Top 10 scores — fewer attempts is better
      </Subtitle>

      {isLoading ? (
        <Message role="status">
          Loading scores...
        </Message>
      ) : error ? (
        <ErrorMessage role="alert">
          {error}
        </ErrorMessage>
      ) : scores.length === 0 ? (
        <Message>
          No scores yet. Be the first to play!
        </Message>
      ) : (
        <Table>
          <thead>
            <tr>
              <TableHeader scope="col">#</TableHeader>
              <TableHeader scope="col">Player</TableHeader>
              <TableHeader scope="col">Attempts</TableHeader>
            </tr>
          </thead>

          <tbody>
            {scores.map((score, index) => (
              <TableRow
                key={score.id}
                $rank={index + 1}
              >
                <TableCell>{getRank(index)}</TableCell>
                <TableCell>{score.playerName}</TableCell>
                <TableCell>{score.attempts}</TableCell>
              </TableRow>
            ))}
          </tbody>
        </Table>
      )}

      <RefreshButton
        onClick={handleRefresh}
        disabled={isLoading}
      >
        {isLoading ? 'Loading...' : 'Refresh'}
      </RefreshButton>
    </Container>
  )
}

export default Leaderboard
