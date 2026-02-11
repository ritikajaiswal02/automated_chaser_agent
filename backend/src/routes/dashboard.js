import express from "express";
import { getDashboardData } from "../services/bolticService.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const data = await getDashboardData();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch dashboard data"
    });
  }
});

export default router;