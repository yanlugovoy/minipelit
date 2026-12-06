import { useState } from 'react'
import styled from 'styled-components'
import MemoryGame from './components/MemoryGame'
import Leaderboard from './components/Leaderboard'

const Page = styled.main`
  max-width: 1100px;
  margin: 0 auto;
  padding: 24px;
`

const PageTitle = styled.h1`
  color: #6d28d9;
  text-align: center;
  font-size: 42px;
  margin: 16px 0 32px;
`

const Layout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 360px);
  align-items: start;
  gap: 32px;

  @media (max-width: 800px) {
    grid-template-columns: 1fr;
    gap: 24px;
  }
`

function App() {
  const [refreshKey, setRefreshKey] = useState(0)

  function handleScoreSaved() {
    setRefreshKey(previous => previous + 1)
  }

  return (
    <Page>
      <PageTitle>Minipelit</PageTitle>

      <Layout>
        <MemoryGame onScoreSaved={handleScoreSaved} />

        <Leaderboard key={refreshKey} />
      </Layout>
    </Page>
  )
}

export default App
