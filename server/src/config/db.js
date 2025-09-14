/*const { Sequelize } = require('sequelize');

const DATABASE_URL = process.env.DATABASE_URL || 'sqlite::memory:';

const sequelize = new Sequelize(DATABASE_URL, {
  dialect: DATABASE_URL.startsWith('postgres') ? 'postgres' : undefined,
  logging: false,
});

async function connectDB() {
  try {
    await sequelize.authenticate();
    // Import models to ensure they're registered
    require('../models/User');
    require('../models/Sermon');
    require('../models/Event');
    require('../models/Donation');
    require('../models/Prayer');
    await sequelize.sync();
    console.log('DB connected & synced');
  } catch (e) {
    console.error('DB error:', e);
    throw e;
  }
}

module.exports = { sequelize, connectDB };*/

/*const { Sequelize } = require("sequelize");

const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: "database.sqlite",
  logging: false
});

module.exports = sequelize;*/


import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config(); // li .env

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: "postgres",
  logging: false, // retire SQL logs
});

export default sequelize;

// src/config/db.js
/*import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: "postgres",
  logging: false,
});

export default sequelize;*/



