import axios from 'axios'

const baseUrl = 'http://localhost:3001/api/scores'

async function createScore(playerName, attempts) {
  const response = await axios.post(baseUrl, {
    playerName,
    attempts
  })

  return response.data
}

export default { createScore }
