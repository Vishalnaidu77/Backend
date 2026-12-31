import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: "http://localhost:8000/",
  withCredentials: true,
});


axiosInstance.interceptors.response.use(
  (response) => response,
  async (err) => {
    const originalReq = err.config;

    // Let network errors and other failures pass through.
    if (!err.response || !originalReq) {
      return Promise.reject(err);
    }

    const isRefreshRequest = originalReq.url?.includes(
      "/api/auth/generate-accesstoken"
    );

    if (
      err.response.status === 401 &&
      !originalReq._retry &&
      !isRefreshRequest
    ) {
      originalReq._retry = true;

      try {
        await axiosInstance.get("/api/auth/generate-accesstoken");
        return axiosInstance(originalReq);
      } catch (refreshErr) {
        return Promise.reject(refreshErr);
      }
    }

    return Promise.reject(err);
  }
);