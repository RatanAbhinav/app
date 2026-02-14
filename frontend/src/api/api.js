import axios from "axios";

const API = axios.create({
  baseURL: "https://app-lfvl.onrender.com/",
});

export default API;