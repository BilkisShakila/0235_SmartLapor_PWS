const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Response = sequelize.define('Response', {
  response_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  report_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
}, {
  tableName: 'responses',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false,
});

module.exports = Response;