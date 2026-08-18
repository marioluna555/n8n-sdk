import { HttpClient, N8nClientConfig } from './client';
import { WorkflowsResource } from './resources/WorkflowsResource';
import { CredentialsResource } from './resources/CredentialsResource';
import { TagsResource } from './resources/TagsResource';

export { N8nClientConfig };

export class N8nClient {
  readonly workflows: WorkflowsResource;
  readonly credentials: CredentialsResource;
  readonly tags: TagsResource;

  constructor(config: N8nClientConfig) {
    const http = new HttpClient(config);
    this.workflows = new WorkflowsResource(http);
    this.credentials = new CredentialsResource(http);
    this.tags = new TagsResource(http);
  }
}
