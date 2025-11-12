// server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import Dashboard from "./models/Dashboard.js";

dotenv.config();
// connect to mongodb

mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));


const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Dashboard data route

app.get("/dashboard", async (req, res) => {
    try {
      const data = await Dashboard.findOne(); // fetch latest dashboard
      res.json(data);
    } catch (err) {
      res.status(500).json({ error: "Failed to fetch dashboard data" });
    }
  });
  

app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});
