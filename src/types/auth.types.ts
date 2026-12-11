export interface AuthCredentials {
  email: string;
  password: string;
}

export interface AuthUser {
  id: string;
  email: string | null;
  displayName: string | null;
}

export type AuthStateListener = (user: AuthUser | null) => void;
