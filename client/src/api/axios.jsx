import axios from "axios";

export const axiosInstanse = axios.create({
  baseURL: "https://gw-92-production.up.railway.app/api/v1",
  headers: { "Content-Type": "Application/json" },
});
