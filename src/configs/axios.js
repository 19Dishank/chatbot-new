import axios from "axios";

export const response = await geminiClient.models.generateContent({
  model: "gemini-3-flash-preview",
  contents: "Hello",
});

api.interceptors.request.use(
  (config) => {
    console.log("Requested on ", config.url);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error("API Error:", error);
    return Promise.reject(error);
  },
);
