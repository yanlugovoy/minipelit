const router = require('express').Router()
const Score = require('../models/score')

router.get('/', async (req, res) => {
  try {
    const scores = await Score.findAll({
      order: [
        ['attempts', 'ASC'],
        ['createdAt', 'ASC'],
        ['id', 'ASC']
      ],
      limit: 10
    })

    res.json(scores)
  } catch (error) {
    console.error(error)
    res.status(500).json({
      error: 'Failed to fetch scores'
    })
  }
})

router.post('/', async (req, res) => {
  try {
    const { playerName, attempts } = req.body || {}

    if (
      typeof playerName !== 'string' ||
      playerName.trim().length === 0 ||
      playerName.trim().length > 50
    ) {
      return res.status(400).json({
        error: 'Player name must be between 1 and 50 characters'
      })
    }

    if (
      !Number.isInteger(attempts) ||
      attempts < 8 ||
      attempts > 2147483647
    ) {
      return res.status(400).json({
        error: 'Invalid number of attempts'
      })
    }

    const score = await Score.create({
      playerName: playerName.trim(),
      attempts
    })

    res.status(201).json(score)
  } catch (error) {
    console.error(error)
    res.status(500).json({
      error: 'Failed to save score'
    })
  }
})

module.exports = router