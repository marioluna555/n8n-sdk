export interface N8nApiErrorDetails {
  status?: number;
  data?: unknown;
  method?: string;
  url?: string;
}

export class N8nApiError extends Error {
  readonly status?: number;
  readonly data?: unknown;
  readonly method?: string;
  readonly url?: string;

  constructor(message: string, details?: N8nApiErrorDetails) {
    super(message);
    this.name = 'N8nApiError';
    this.status = details?.status;
    this.data = details?.data;
    this.method = details?.method;
    this.url = details?.url;

    Object.setPrototypeOf(this, new.target.prototype);
  }
}
