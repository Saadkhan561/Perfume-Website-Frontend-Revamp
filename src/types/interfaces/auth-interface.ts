import { Value } from "react-phone-number-input";
import { User } from "./user-interface";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface SignupPayload {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  phone: Value | undefined;
}

export interface SignupResponse {
  user: User;
  message: string;
}

export interface LoginResponse extends SignupResponse {
  token: string;
}
