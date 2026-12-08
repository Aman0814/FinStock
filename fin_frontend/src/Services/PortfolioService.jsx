
import axios from "axios";
import { handleError } from "../Helpers/ErrorHandler";
import { API_BASE_URL } from "../config/api";

const api = `${API_BASE_URL}/api/portfolio/`;

export const portfolioAddAPI = async (symbol) => {
  try {
    const data = await axios.post(api + `?symbol=${symbol}`);
    return data;
  } catch (error) {
    handleError(error);
    throw error;
  }
};

export const portfolioDeleteAPI = async (symbol) => {
  try {
    const data = await axios.delete(api + `?symbol=${symbol}`);
    return data;
  } catch (error) {
    handleError(error);
    throw error;
  }
};

export const portfolioGetAPI = async () => {
  try {
    const data = await axios.get(api);
    return data;
  } catch (error) {
    handleError(error);
    throw error;
  }
};
