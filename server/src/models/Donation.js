const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Donation = sequelize.define('Donation', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  user_id: { type: DataTypes.INTEGER, allowNull: true },
  amount_cents: { type: DataTypes.INTEGER, allowNull: false },
  currency: { type: DataTypes.STRING, defaultValue: 'usd' },
  stripe_pi_id: { type: DataTypes.STRING },
  status: { type: DataTypes.STRING },
  receipt_email: { type: DataTypes.STRING },
}, { tableName: 'donations', timestamps: true });

module.exports = Donation;
