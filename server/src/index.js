/*require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { connectDB } = require('./config/db');
const authRoutes = require('./routes/auth');
const sermonsRoutes = require('./routes/sermons');
const eventsRoutes = require('./routes/events');
const donationsRoutes = require('./routes/donations');
const prayersRoutes = require('./routes/prayers');

const app = express();
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(rateLimit({ windowMs: 60_000, limit: 120 }));

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/sermons', sermonsRoutes);
app.use('/api/v1/events', eventsRoutes);
app.use('/api/v1/donations', donationsRoutes);
app.use('/api/v1/prayers', prayersRoutes);

app.get('/health', (_req, res) => res.json({ ok: true }));

const port = process.env.PORT || 4000;
connectDB().then(() => {
  app.listen(port, () => console.log(`API running on port ${port}`));
}).catch(err => {
  console.error('Failed to start:', err);
  process.exit(1);
});*/


/*const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const { sequelize } = require("./models");
const authRoutes = require("./routes/auth");

const app = express();
app.use(bodyParser.json());
app.use(cors());

// Test endpoint
app.get("/", (req, res) => {
  res.json({ status: "ok", message: "⛪ Church API is running" });
});

// Auth routes
app.use("/auth", authRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, async () => {
  try {
    await sequelize.authenticate();
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log("✅ Database connected!");
  } catch (err) {
    console.error("❌ Database connection error:", err);
  }
});*/


const express = require("express");
const sequelize = require("./config/db.js");

const app = express();
const PORT = process.env.PORT || 5000;

sequelize.authenticate()
  .then(() => console.log("✅ PostgreSQL connected successfully!"))
  .catch(err => console.error("❌ Database connection failed:", err));

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

/*import express from "express";
import sequelize from "./config/db.js";

const app = express();
const PORT = process.env.PORT || 5000;

sequelize.authenticate()
  .then(() => console.log("✅ PostgreSQL connected successfully!"))
  .catch(err => console.error("❌ Database connection failed:", err));

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});*/



