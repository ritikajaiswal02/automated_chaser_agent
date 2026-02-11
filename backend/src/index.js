import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import bolticCallbackRoutes from "./routes/bolticCallback.js";
import axios from "axios";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// 🔑 in-memory store
let latestDashboardData = null;

// Middlewares
app.use(cors());
app.use(express.json());

// 🔹 Boltic callback
app.post("/api/boltic/callback", (req, res) => {
  const dashboard = req.body.dashboard;

  console.log("✅ Received dashboard data from Boltic:");
  console.log(JSON.stringify(dashboard, null, 2));

  latestDashboardData = dashboard;

  res.status(200).json({ received: true });
});

// 🔹 React fetches dashboard here
app.get("/api/dashboard", (req, res) => {
  if (!latestDashboardData) {
    return res.status(404).json({
      message: "Dashboard data not ready yet"
    });
  }

  res.json(latestDashboardData);
});

app.post("/api/dashboard/refresh", async (req, res) => {
  try {
    // 🔁 Trigger Boltic workflow
    await axios.post(
      "https://asia-south1.api.boltic.io/service/webhook/temporal/v1.0/2e87eb6c-e34c-487c-8850-c622ee48d9af/workflows/execute/5f61c809-317e-4ceb-b57b-b84da0ffa0b5",
      {},
      { headers: { "Content-Type": "application/json" } }
    );

    res.json({
      message: "Boltic workflow triggered"
    });
  } catch (error) {
    console.error("Error triggering workflow", error.message);
    res.status(500).json({ error: "Failed to trigger workflow" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});