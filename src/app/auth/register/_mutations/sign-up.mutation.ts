import axiosInstance from "@/lib/axios";
import { URL } from "@/lib/base-urls/auth-urls";
import {
  SignupPayload,
  SignupResponse,
} from "@/types/interfaces/auth-interface";
import { useMutation, UseMutationResult } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { toast } from "react-toastify";

export const useSignup = (): UseMutationResult<
  SignupResponse,
  AxiosError<{ error: string }>,
  SignupPayload
> => {
  const signup = async (payload: SignupPayload): Promise<SignupResponse> => {
    const user = await axiosInstance.post(URL.createUser, payload);
    return user.data;
  };
  return useMutation({
    mutationKey: ["signup"],
    mutationFn: signup,
    onSuccess(data) {
      toast.success(data.message);
    },
    onError(error) {
      toast.error(error.response?.data.error ?? "Something went wrong");
    },
  });
};
