import type { ContactMessage } from "../../types/contact.types";
import type { ContactService } from "./contact.interface";

export interface EmailJsClient {
  send(
    serviceId: string,
    templateId: string,
    templateParams: Record<string, string>,
    publicKey: string,
  ): Promise<unknown>;
}

export interface EmailJsConfig {
  serviceId: string;
  templateId: string;
  publicKey: string;
}

export class EmailJsContactService implements ContactService {
  constructor(
    private readonly client: EmailJsClient,
    private readonly config: EmailJsConfig,
  ) {}

  async sendMessage(message: ContactMessage): Promise<void> {
    await this.client.send(
      this.config.serviceId,
      this.config.templateId,
      {
        name: message.name,
        email: message.email,
        phone: message.phone ?? "",
        message: message.message,
      },
      this.config.publicKey,
    );
  }
}
