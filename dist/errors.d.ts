export interface N8nApiErrorDetails {
    status?: number;
    data?: unknown;
    method?: string;
    url?: string;
}
export declare class N8nApiError extends Error {
    readonly status?: number;
    readonly data?: unknown;
    readonly method?: string;
    readonly url?: string;
    constructor(message: string, details?: N8nApiErrorDetails);
}
//# sourceMappingURL=errors.d.ts.map