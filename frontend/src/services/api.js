// src/services/api.js
export async function fetchDashboard() {
  const response = await fetch("http://localhost:5000/api/dashboard");

  if (!response.ok) {
    throw new Error("Dashboard data not available yet");
  }

  return response.json();
}