import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: "http://localhost:8000/",
  withCredentials: true,
});

axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  async (err) => {
    let originalReq = err.config;

    if (err.response.status === 401 || !originalReq.retry) {
      originalReq.retry = true;

      try {
        await axiosInstance.get("/api/auth/generate-accesstoken");
        return axiosInstance(originalReq);
      } catch (err) {
        window.location.href = "/";
        return Promise.reject("Error from interceptor", err);
      }
    }
  },
);


axiosInstance.interceptors.response.use(
    (response) => response,
    async (err) => {
        let originalReq = err.config;
        const refreshUrl = "/api/auth/generate-accesstoken";

        if (
            err.response?.status !== 401 ||
            !originalReq ||
            originalReq._retry ||
            originalReq.url?.includes(refreshUrl)
        ) return Promise.reject(err);

        originalReq._retry = true

        try {
            await axiosInstance.get(refreshUrl)
            return axiosInstance(originalReq)
        } catch (refreshErr) {
            return Promise.reject(refreshErr)
        }
    }
)