// todo fix this interceptors it should return error msg on console,
import axios from "axios";
export let interceptorErrors = {};
export const openrouterClient = axios.create({
  baseURL: import.meta.env.VITE_OPENROUTER_BASE_URL,
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_OPENROUTER_API_KEY}`,
    "HTTP-Referer": window.location.origin,
    "X-Title": "Chatbot",
    "Content-Type": "application/json",
  },
});

openrouterClient.interceptors.request.use(
  (config) => {
    console.log("Request sent on:", config.url);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

openrouterClient.interceptors.response.use(
  (response) => {
    // console.log(response);
    return response;
  },

  (error) => {
    if (error.response) {
      interceptorErrors = {
        status: error.response.status,
        data: error.response.data,
        message: error.response.data?.error || error.message,
      };
      console.error("API Error:", {
        status: error.response.status,
        data: error.response.data,
        message: error.response.data?.error || error.message,
      });
    } else if (error.request) {
      console.error("No response received:", error.request);
    } else {
      console.error("Error setting up request:", error.message);
    }

    return Promise.reject(error);
  },
);
