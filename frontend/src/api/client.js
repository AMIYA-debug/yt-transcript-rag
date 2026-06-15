import axios from "axios";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 60000,
});

const getApiErrorMessage = (error) => {
  if (error.response?.data?.detail) {
    return Array.isArray(error.response.data.detail)
      ? error.response.data.detail.map((item) => item.msg).join(", ")
      : error.response.data.detail;
  }

  if (error.response?.data?.message) {
    return error.response.data.message;
  }

  if (error.code === "ECONNABORTED") {
    return "The request timed out. Please try again.";
  }

  if (error.request) {
    return "Unable to reach the API. Make sure the FastAPI server is running.";
  }

  return error.message || "Something went wrong.";
};

export const processVideo = async (url) => {
  try {
    const response = await apiClient.post("/process-video", { url });
    return response.data;
  } catch (error) {
    throw new Error(getApiErrorMessage(error));
  }
};

export const sendMessage = async (videoId, question) => {
  try {
    const response = await apiClient.post("/chat", {
      video_id: videoId,
      question,
    });
    return response.data;
  } catch (error) {
    throw new Error(getApiErrorMessage(error));
  }
};

export default apiClient;
