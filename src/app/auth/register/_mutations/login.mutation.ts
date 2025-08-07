import axiosInstance from "@/lib/axios";
import { URL } from "@/lib/base-urls/auth-urls";
import { LoginPayload } from "@/types/interfaces/auth-interface";
import { LoginResponse } from "@/types/interfaces/user-interface";
import { useMutation, UseMutationResult } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { toast } from "react-toastify";

export const useLogin = (): UseMutationResult<
  LoginResponse,
  AxiosError<{ message: string }>,
  LoginPayload
> => {
  const login = async (payload: LoginPayload): Promise<LoginResponse> => {
    const user = await axiosInstance.post(URL.login, payload);
    return user.data;
  };
  return useMutation({
    mutationKey: ["login"],
    mutationFn: login,
    onSuccess(data) {
      toast.success(data.message);
    },
    onError(error) {
      toast.error(error.message);
    },
  });
};
