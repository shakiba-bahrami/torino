import { getCookie } from "../utils/cookies";
import axios from "axios";
import { demoAdapter } from "@/core/demo/demoAdapter";
import { api } from "@/core/config/api";

const getNewTokens = async () => {
  const refreshToken = getCookie("refreshToken");
  if (!refreshToken) return;
  try {
    const response = await axios.post(
      "/auth/refresh-token",
      { refreshToken },
      { adapter: demoAdapter },
    );
    return { response };
  } catch (error) {
    return { error };
  }
};

const getUserData = async () => {
  const userData = await api.get("/user/profile");
  return userData;
};

export { getNewTokens, getUserData };
