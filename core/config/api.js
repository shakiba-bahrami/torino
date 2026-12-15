import { getNewTokens } from "@/core/services/authService";
import { getCookie, setCookie } from "@/core/utils/cookies";
import axios from "axios";
import { demoAdapter } from "@/core/demo/demoAdapter";

const api = axios.create({
  adapter: demoAdapter,
});

api.interceptors.request.use(
  (request) => {
    const accessToken = getCookie("accessToken");
    if (accessToken) {
      request.headers["Authorization"] = `Bearer ${accessToken}`;
    }
    return request;
  },
  (error) => {
    return Promise.reject(error);
  },
  
);

api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error?.config;
    if (
      (error?.response?.status === 401 || error?.response?.status === 403) &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;
      const res = await getNewTokens();
      if (res?.response?.status === 200) {
        setCookie("accessToken", res?.response?.data?.accessToken, 30);
        return api(originalRequest);
      } else {
        setCookie("accessToken", "", 0);
        setCookie("refreshToken", "", 0);
      }
    }
    return Promise.reject(error);
  },
);
export { api };
