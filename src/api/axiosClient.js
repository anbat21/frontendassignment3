import axios from "axios";

const baseURL =
  import.meta.env.VITE_API_URL ||
  "https://backendassignment2-s2t4.onrender.com/api";

const axiosClient = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json"
  }
});

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API error:", error);
    return Promise.reject(error);
  }
);

export default axiosClient;
