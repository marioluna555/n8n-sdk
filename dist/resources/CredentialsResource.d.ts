import { HttpClient } from '../client';
import type { N8nCredential, N8nCredentialSchema, CreateCredentialInput } from '../types/credential';
export declare class CredentialsResource {
    private readonly http;
    constructor(http: HttpClient);
    list(): Promise<N8nCredential[]>;
    getSchema(type: string): Promise<N8nCredentialSchema>;
    create(data: CreateCredentialInput): Promise<N8nCredential>;
    delete(id: string): Promise<void>;
}
//# sourceMappingURL=CredentialsResource.d.ts.map