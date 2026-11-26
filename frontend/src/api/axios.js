


import axios from "axios";

// Create Axios instance
const api = axios.create({
  baseURL: "https://ksupreme.onrender.com/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;