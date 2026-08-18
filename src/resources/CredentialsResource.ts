import { HttpClient } from '../client';
import type {
  N8nCredential,
  N8nCredentialSchema,
  CreateCredentialInput,
} from '../types/credential';

export class CredentialsResource {
  constructor(private readonly http: HttpClient) {}

  async list(): Promise<N8nCredential[]> {
    const res = await this.http.get<{ data: N8nCredential[] }>('/credentials');
    return res.data ?? [];
  }

  async getSchema(type: string): Promise<N8nCredentialSchema> {
    return this.http.get<N8nCredentialSchema>(`/credentials/schema/${type}`);
  }

  async create(data: CreateCredentialInput): Promise<N8nCredential> {
    return this.http.post<N8nCredential>('/credentials', data);
  }

  async delete(id: string): Promise<void> {
    return this.http.delete(`/credentials/${id}`);
  }
}
