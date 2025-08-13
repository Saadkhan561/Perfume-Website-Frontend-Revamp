import axiosInstance from "@/lib/axios";
import { URL } from "@/lib/base-urls/auth-urls";
import { LoginPayload, LoginResponse } from "@/types/interfaces/auth-interface";
import { useMutation, UseMutationResult } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { toast } from "react-toastify";
import { setCookie } from "cookies-next";
import useUserStore from "@/store/user-store";

export const useLogin = (): UseMutationResult<
  LoginResponse,
  AxiosError<{ error: string }>,
  LoginPayload
> => {
  const userStore = useUserStore();
  const login = async (payload: LoginPayload): Promise<LoginResponse> => {
    const user = await axiosInstance.post(URL.login, payload);
    return user.data;
  };
  return useMutation({
    mutationKey: ["login"],
    mutationFn: login,
    onSuccess(data) {
      toast.success(data.message);
      setCookie("token", data.token, { maxAge: 60 * 60 * 24 });
      userStore.addUserInfo(data);
    },
    onError(error) {
      toast.error(error.response?.data.error ?? "Something went wrong");
    },
  });
};
