// models/Dashboard.js
import mongoose from "mongoose";

const dashboardSchema = new mongoose.Schema({
  waterTank: {
    level: Number,
    status: String,
  },
  pump: {
    status: String,
  },
  notifications: [
    {
      message: String,
      time: String,
    },
  ],
  maintenance: {
    lastCleaned: String,
    nextReminder: String,
    dueSoon: Boolean,
  },
  analytics: {
    today: String,
    weekly: String,
    note: String,
  },
  ecoImpact: {
    saved: String,
    efficiency: String,
    recycled: String,
  },
});

export default mongoose.model("Dashboard", dashboardSchema);
