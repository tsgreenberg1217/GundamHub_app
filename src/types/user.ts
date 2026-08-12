export type role = 'ADMIN' | 'CUSTOMER' | 'GUEST';

export interface AuthenticationPayload {
  email: string;
  password: string;
}

export interface UserResponse {
  id: String;
  username: String;
  role: role;
}

export interface UserState {
  isLogedIn: boolean;
  role: role;
  token: String;
}
