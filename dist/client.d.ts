export interface N8nClientConfig {
    baseUrl: string;
    apiKey: string;
    internalSecret?: string;
}
export declare class HttpClient {
    private readonly axios;
    constructor(config: N8nClientConfig);
    get<T>(path: string, params?: Record<string, string>): Promise<T>;
    post<T>(path: string, data?: unknown): Promise<T>;
    put<T>(path: string, data?: unknown): Promise<T>;
    delete<T = void>(path: string): Promise<T>;
}
//# sourceMappingURL=client.d.ts.map