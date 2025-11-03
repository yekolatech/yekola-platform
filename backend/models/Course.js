const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Course = sequelize.define('Course', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  subtitle: {
    type: DataTypes.TEXT,
    defaultValue: null
  },
  description: {
    type: DataTypes.TEXT,
    defaultValue: null
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0
  },
  thumbnail: {
    type: DataTypes.STRING,
    defaultValue: null
  },
  language: {
    type: DataTypes.STRING,
    defaultValue: 'English'
  },
  level: {
    type: DataTypes.ENUM('beginner', 'intermediate', 'advanced'),
    defaultValue: 'beginner'
  },
  status: {
    type: DataTypes.ENUM('draft', 'published', 'archived'),
    defaultValue: 'draft'
  },
  totalDuration: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  totalLectures: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  averageRating: {
    type: DataTypes.DECIMAL(3, 2),
    defaultValue: 0
  },
  totalStudents: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  }
}, {
  tableName: 'courses',
  timestamps: true
});

module.exports = Course;