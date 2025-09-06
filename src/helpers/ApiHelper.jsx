// /* npm install --save-dev @types/node */ for  process dependencies

import axios from "axios";

// API URL setup

const API_URL = process.env.REACT_APP_API_URL || process.env.REACT_APP_API_URL_DEV;
// const API_URL = 'http://localhost:3001/api/v1';

// Create Axios instance
const axiosApi = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Set token if available in localStorage
const setAuthHeader = (config) => {
  const token = localStorage.getItem("auth_token");
  if (token) {
    config.headers = {
      ...config.headers,
      Authorization: `Bearer ${token}`,
    };
  }
};

// Add interceptor for each request to attach token
axiosApi.interceptors.request.use(
  (config) => {
    setAuthHeader(config);
    return config;
  },
  (error) => Promise.reject(error)
);

// Global response interceptor for error handling

axiosApi.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;

    const errorMsg = error?.response?.data?.message || "An error occurred.";

    if (status === 401) {
      console.error("Unauthorized - Redirecting to login...");
      localStorage.removeItem("auth_token");
      window.location.href = "/"; // Redirect to the login page
    }
    return Promise.reject(errorMsg);
  }
);

// Common API methods
export async function get(url, config = {}) {
  const response = await axiosApi.get(url, config).then((response) => response.data);
  return response;
}

export async function post(url, data, config = {}) {
  if (data instanceof FormData) {
    const formConfig = {
      ...config,
      headers: {
        "Content-Type": "multipart/form-data",
      },
    };
    return axiosApi.post(url, data, formConfig).then((response) => response.data);
  }
  return axiosApi.post(url, data, config).then((response) => response.data);
}

export async function put(url, data, config = {}) {
  if (data instanceof FormData) {
    const formConfig = {
      ...config,
      headers: {
        "Content-Type": "multipart/form-data",
      },
    };
    return axiosApi.post(url, data, formConfig).then((response) => response.data);
  }
  return axiosApi.put(url, data, config).then((response) => response.data);
}

export async function del(url, config = {}) {
  return axiosApi.delete(url, config).then((response) => response.data);
}
