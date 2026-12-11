import type {
  AuthCredentials,
  AuthStateListener,
  AuthUser,
} from "../../types/auth.types";

export interface AuthService {
  signIn(credentials: AuthCredentials): Promise<AuthUser>;
  signOut(): Promise<void>;
  getCurrentUser(): AuthUser | null;
  onAuthStateChanged(listener: AuthStateListener): () => void;
}
