require('dotenv').config()

const express = require('express')
const cors = require('cors')
const sequelize = require('./database')
const scoresRouter = require('./controllers/scores')

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api/scores', scoresRouter)

async function start() {
  try {
    await sequelize.authenticate()
    console.log('Connected to PostgreSQL')

    await sequelize.sync()
    console.log('Database synchronized')

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`)
    })
  } catch (error) {
    console.error('Database initialization failed:', error.message)
    process.exit(1)
  }
}

start()
