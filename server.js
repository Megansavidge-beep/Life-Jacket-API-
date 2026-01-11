const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// TEMP in-memory tracker data
let trackerStatus = {
  status: "Connected",
  lastSignal: "2 minutes ago",
  battery: 92,
};

// health check
app.get("/", (req, res) => {
  res.send("Life Jacket API is running");
});

// ✅ GET status (APP uses this)
app.get("/status", (req, res) => {
  res.json({ success: true, trackerStatus });
});

// ✅ POST update (HARDWARE uses this later)
app.post("/status", (req, res) => {
  const { status, lastSignal, battery } = req.body || {};

  trackerStatus = {
    status: status ?? trackerStatus.status,
    lastSignal: lastSignal ?? trackerStatus.lastSignal,
    battery: battery ?? trackerStatus.battery,
  };

  res.json({ success: true, trackerStatus });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Life Jacket API running on http://0.0.0.0:${PORT}`);
});



