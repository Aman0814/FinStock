import axios from "axios";
import { API_BASE_URL } from "../config/api";

const api = `${API_BASE_URL}/api/`;

export const loginAPI = async (username, password) => {
  return axios.post(api + "account/login", {
    username,
    password,
  });
};

export const registerAPI = async (email, username, password) => {
  return axios.post(api + "account/register", {
    email,
    username,
    password,
  });
};
