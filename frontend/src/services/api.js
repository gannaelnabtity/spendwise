
import axios from "axios";

const API = axios.create({
  baseURL: "https://spendwisee-26b7.onrender.com/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export default API;
