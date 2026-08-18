import { HttpClient } from '../client';
import type { N8nTag } from '../types/tag';

export class TagsResource {
  constructor(private readonly http: HttpClient) {}

  async get(id: string): Promise<N8nTag> {
    return this.http.get<N8nTag>(`/tags/${id}`);
  }

  async getByName(name: string): Promise<N8nTag | null> {
    const res = await this.http.get<{ data: N8nTag[] }>('/tags', { name });
    return res.data?.[0] ?? null;
  }

  async create(name: string): Promise<N8nTag> {
    return this.http.post<N8nTag>('/tags', { name });
  }

  async delete(id: string): Promise<void> {
    return this.http.delete(`/tags/${id}`);
  }
}
