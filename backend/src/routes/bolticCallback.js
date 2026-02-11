import express from "express";

const router = express.Router();

// This endpoint receives data FROM Boltic HTTP node
router.post("/callback", (req, res) => {
  console.log("✅ Received dashboard data from Boltic:");
  console.log(JSON.stringify(req.body, null, 2));

  res.status(200).json({
    received: true,
    dashboard: req.body.dashboard
  });
});

export default router;