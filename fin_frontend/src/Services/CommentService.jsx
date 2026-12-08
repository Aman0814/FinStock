
import axios from "axios";
import { handleError } from "../Helpers/ErrorHandler";
import { API_BASE_URL } from "../config/api";

const api = `${API_BASE_URL}/api/comment/`;

export const commentPostAPI = async (title, content, symbol) => {
  try {
    const data = await axios.post(api + `${symbol}`, {
      title: title,
      content: content,
    });

    return data;
  } catch (error) {
    handleError(error);
    throw error;
  }
};

export const commentGetAPI = async (symbol) => {
  try {
    const data = await axios.get(api + `?Symbol=${symbol}`);

    return data;
  } catch (error) {
    handleError(error);
    throw error;
  }
};
