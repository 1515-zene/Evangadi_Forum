import axios from "axios";

const axiosBase = axios.create({
  baseURL: "http://localhost:9000/api",
});

export default axiosBase;
