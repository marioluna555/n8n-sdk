import { N8nClientConfig } from './client';
import { WorkflowsResource } from './resources/WorkflowsResource';
import { CredentialsResource } from './resources/CredentialsResource';
import { TagsResource } from './resources/TagsResource';
export { N8nClientConfig };
export declare class N8nClient {
    readonly workflows: WorkflowsResource;
    readonly credentials: CredentialsResource;
    readonly tags: TagsResource;
    constructor(config: N8nClientConfig);
}
//# sourceMappingURL=N8nClient.d.ts.map