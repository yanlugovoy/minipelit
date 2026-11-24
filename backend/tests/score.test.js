require('dotenv').config()

const { test, after } = require('node:test')
const assert = require('node:assert/strict')

const Score = require('../models/score')
const sequelize = require('../database')

test('Accepts a valid score', async () => {
  const score = Score.build({
    playerName: 'Alex',
    attempts: 12
  })

  await assert.doesNotReject(() => score.validate())
})

test('Accepts the minimum number of attempts', async () => {
  const score = Score.build({
    playerName: 'Anna',
    attempts: 8
  })

  await assert.doesNotReject(() => score.validate())
})

test('Rejects an empty player name', async () => {
  const score = Score.build({
    playerName: '',
    attempts: 12
  })

  await assert.rejects(() => score.validate())
})

test('Rejects a blank player name', async () => {
  const score = Score.build({
    playerName: '   ',
    attempts: 12
  })

  await assert.rejects(() => score.validate())
})

test('Rejects fewer than 8 attempts', async () => {
  const score = Score.build({
    playerName: 'Alex',
    attempts: 7
  })

  await assert.rejects(() => score.validate())
})

test('Rejects negative attempts', async () => {
  const score = Score.build({
    playerName: 'Alex',
    attempts: -5
  })

  await assert.rejects(() => score.validate())
})

test('Rejects decimal attempts', async () => {
  const score = Score.build({
    playerName: 'Alex',
    attempts: 10.5
  })

  await assert.rejects(() => score.validate())
})

test('Rejects null attempts', async () => {
  const score = Score.build({
    playerName: 'Alex',
    attempts: null
  })

  await assert.rejects(() => score.validate())
})

test('Rejects a name longer than 50 characters', async () => {
  const score = Score.build({
    playerName: 'a'.repeat(51),
    attempts: 12
  })

  await assert.rejects(() => score.validate())
})

after(async () => {
  await sequelize.close()
})
