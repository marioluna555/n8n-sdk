import { HttpClient } from '../client';
import type { N8nTag } from '../types/tag';
export declare class TagsResource {
    private readonly http;
    constructor(http: HttpClient);
    get(id: string): Promise<N8nTag>;
    getByName(name: string): Promise<N8nTag | null>;
    create(name: string): Promise<N8nTag>;
    delete(id: string): Promise<void>;
}
//# sourceMappingURL=TagsResource.d.ts.map