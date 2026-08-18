import axios, { AxiosInstance, AxiosError } from 'axios';
import { N8nApiError } from './errors';

export interface N8nClientConfig {
  baseUrl: string;
  apiKey: string;
  internalSecret?: string;
}

export class HttpClient {
  private readonly axios: AxiosInstance;

  constructor(config: N8nClientConfig) {
    this.axios = axios.create({
      baseURL: `${config.baseUrl}/api/v1`,
      headers: {
        'X-N8N-API-KEY': config.apiKey,
        'Content-Type': 'application/json',
        ...(config.internalSecret
          ? { 'X-App-Internal-Secret': config.internalSecret }
          : {}),
      },
    });

    this.axios.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.config?.headers) {
          delete error.config.headers['X-N8N-API-KEY'];
          delete error.config.headers['X-App-Internal-Secret'];
        }
        throw new N8nApiError(error.message, {
          status: error.response?.status,
          data: error.response?.data,
          method: error.config?.method,
          url: error.config?.url,
        });
      }
    );
  }

  async get<T>(path: string, params?: Record<string, string>): Promise<T> {
    const res = await this.axios.get<T>(path, { params });
    return res.data;
  }

  async post<T>(path: string, data?: unknown): Promise<T> {
    const res = await this.axios.post<T>(path, data);
    return res.data;
  }

  async put<T>(path: string, data?: unknown): Promise<T> {
    const res = await this.axios.put<T>(path, data);
    return res.data;
  }

  async delete<T = void>(path: string): Promise<T> {
    const res = await this.axios.delete<T>(path);
    return res.data;
  }
}
