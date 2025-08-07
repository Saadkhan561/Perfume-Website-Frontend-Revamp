export interface User {
  _id: string;
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  phone: number;
  role: string;
  isGuest: boolean;
  address: string;
  city: string;
}

export interface LoginResponse {
  token: string;
  user: User;
  message: string;
}

export interface UserAddress {
  address: string;
  city: string;
}

export interface UpdateAddressResponse {
  message: string;
  userAddress: UserAddress;
}
