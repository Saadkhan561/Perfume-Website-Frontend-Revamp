import { LoginResponse, UserAddress } from "./user-interface";

export interface UserStoreInterface {
  currentUser: LoginResponse | null;
  isLoading: boolean;
  addUserInfo: (newUserInfo: LoginResponse) => void;
  deleteUserInfo: () => void;
  addUserAddress: (addressObj: UserAddress) => void;
}
