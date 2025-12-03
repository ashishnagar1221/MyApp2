import axios from 'axios';

const API_BASE = 'http://192.168.29.143:3600/api/users';

export const registerUser = async (email, password) => {
  return axios.post(`${API_BASE}/register`, { email, password });
};

export const verifyUser = async (email, otp) => {
  return axios.post(`${API_BASE}/verify`, { email, otp });
};

export const loginUser = async (email, password) => {
  return axios.post(`${API_BASE}/login`, { email, password });
};
