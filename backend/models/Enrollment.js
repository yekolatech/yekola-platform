const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Enrollment = sequelize.define('Enrollment', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  progressPercentage: {
    type: DataTypes.DECIMAL(5, 2),
    defaultValue: 0
  },
  completedAt: {
    type: DataTypes.DATE,
    defaultValue: null
  }
}, {
  tableName: 'enrollments',
  timestamps: true
});

module.exports = Enrollment;