import { HttpClient } from '../client';
import type { N8nWorkflow, N8nTagRef, CreateWorkflowInput, UpdateWorkflowInput, CloneWorkflowInput, CloneWorkflowResult } from '../types/workflow';
export declare class WorkflowsResource {
    private readonly http;
    constructor(http: HttpClient);
    list(): Promise<N8nWorkflow[]>;
    listByTags(tags: string[]): Promise<N8nWorkflow[]>;
    get(id: string): Promise<N8nWorkflow>;
    create(data: CreateWorkflowInput): Promise<N8nWorkflow>;
    update(id: string, data: UpdateWorkflowInput): Promise<N8nWorkflow>;
    delete(id: string): Promise<void>;
    activate(id: string): Promise<N8nWorkflow>;
    deactivate(id: string): Promise<N8nWorkflow>;
    updateTags(id: string, tags: Array<{
        id: string;
    }>): Promise<N8nTagRef[]>;
    clone(baseId: string, input: CloneWorkflowInput): Promise<CloneWorkflowResult>;
}
//# sourceMappingURL=WorkflowsResource.d.ts.map