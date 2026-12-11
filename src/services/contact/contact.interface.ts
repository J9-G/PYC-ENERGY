import type { ContactMessage } from "../../types/contact.types";

export interface ContactService {
  sendMessage(message: ContactMessage): Promise<void>;
}
