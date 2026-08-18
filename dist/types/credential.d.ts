export interface N8nCredential {
    id: string;
    name: string;
    type: string;
    createdAt?: string;
    updatedAt?: string;
}
export type CreateCredentialInput = {
    name: string;
    type: string;
    data: Record<string, unknown>;
};
export type N8nCredentialSchema = Record<string, unknown>;
//# sourceMappingURL=credential.d.ts.map