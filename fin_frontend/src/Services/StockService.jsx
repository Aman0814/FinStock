import axios from "axios";
import { API_BASE_URL } from "../config/api";

const api = `${API_BASE_URL}/api/stock`;

export const getStockListAPI = (pageNumber, pageSize) =>
  axios.get(`${api}?PageNumber=${pageNumber}&PageSize=${pageSize}`);
