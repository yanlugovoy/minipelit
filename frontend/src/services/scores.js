import axios from 'axios'

const baseUrl = 'http://localhost:3001/api/scores'

async function getScores() {
  const response = await axios.get(baseUrl, {
    timeout: 10000
  })

  return response.data
}

async function createScore(playerName, attempts) {
  const response = await axios.post(baseUrl, {
    playerName,
    attempts
  }, {
    timeout: 10000
  })

  return response.data
}

export default { getScores, createScore }
