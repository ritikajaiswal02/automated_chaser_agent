import axios from "axios";

const API_URL =
  "https://asia-south1.api.boltic.io/service/webhook/temporal/v1.0/2e87eb6c-e34c-487c-8850-c622ee48d9af/workflows/execute/5f61c809-317e-4ceb-b57b-b84da0ffa0b5";

export async function getDashboardData() {
  try {
    const requestData = {};

    const headers = {
      "Content-Type": "application/json"
    };

    const response = await axios.post(API_URL, requestData, { headers });

    // Boltic returns the final node output here
    return response.data;
  } catch (error) {
    console.error("Boltic workflow execution failed:", error.message);
    throw error;
  }
}
