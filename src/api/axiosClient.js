import axios from "axios";

const axiosClient = axios.create({
  baseURL: "http://localhost:5140/api", // change to your backend URL
  headers: { "Content-Type": "application/json" },
});

export default axiosClient;
