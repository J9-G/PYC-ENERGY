import type {
  AuthCredentials,
  AuthStateListener,
  AuthUser,
} from "../../types/auth.types";
import type { AuthService } from "./auth.interface";

export interface FirebaseAuthClient {
  signIn(credentials: AuthCredentials): Promise<AuthUser>;
  signOut(): Promise<void>;
  getCurrentUser(): AuthUser | null;
  onAuthStateChanged(listener: AuthStateListener): () => void;
}

export class FirebaseAuthService implements AuthService {
  constructor(private readonly client: FirebaseAuthClient) {}

  signIn(credentials: AuthCredentials): Promise<AuthUser> {
    return this.client.signIn(credentials);
  }

  signOut(): Promise<void> {
    return this.client.signOut();
  }

  getCurrentUser(): AuthUser | null {
    return this.client.getCurrentUser();
  }

  onAuthStateChanged(listener: AuthStateListener): () => void {
    return this.client.onAuthStateChanged(listener);
  }
}
