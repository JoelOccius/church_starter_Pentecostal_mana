/*import express from "express";
import sequelize from "./config/db.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Test connection
sequelize.authenticate()
  .then(() => console.log("✅ PostgreSQL connected successfully!"))
  .catch(err => console.error("❌ Database connection failed:", err));

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});



 /*import User from "./models/User.js";

sequelize.sync({ alter: true })  // alter = modify existing table
  .then(() => console.log("✅ All models synced with database!"))
  .catch(err => console.error("❌ Sync failed:", err));*/
