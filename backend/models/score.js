const { DataTypes } = require('sequelize')
const sequelize = require('../database')

const Score = sequelize.define('Score', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  playerName: {
    type: DataTypes.STRING(50),
    allowNull: false,
    validate: {
      notEmpty: true,
      len: [1, 50],
      notBlank(value) {
        if (value.trim() === '') {
          throw new Error('Player name cannot be blank')
        }
      }
    }
  },
  attempts: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      isInt: true,
      min: 8
    }
  }
}, {
  tableName: 'scores',
  timestamps: true,
  updatedAt: false
})

module.exports = Score
