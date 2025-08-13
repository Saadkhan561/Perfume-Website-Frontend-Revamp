import { LoginPayload, SignupPayload } from "@/types/interfaces/auth-interface";

export const LoginInitialValues: LoginPayload = {
  email: "",
  password: "",
};

export const SignupInitialValues: SignupPayload = {
  email: "",
  password: "",
  first_name: "",
  last_name: "",
  phone: undefined,
};
