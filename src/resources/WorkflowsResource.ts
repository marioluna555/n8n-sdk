import { randomUUID } from 'crypto';
import { HttpClient } from '../client';
import type {
  N8nWorkflow,
  N8nTagRef,
  CreateWorkflowInput,
  UpdateWorkflowInput,
  CloneWorkflowInput,
  CloneWorkflowResult,
} from '../types/workflow';

export class WorkflowsResource {
  constructor(private readonly http: HttpClient) {}

  async list(): Promise<N8nWorkflow[]> {
    const res = await this.http.get<{ data: N8nWorkflow[] }>('/workflows');
    return res.data ?? [];
  }

  async listByTags(tags: string[]): Promise<N8nWorkflow[]> {
    const res = await this.http.get<{ data: N8nWorkflow[] }>('/workflows', {
      tags: tags.join(','),
    });
    return res.data ?? [];
  }

  async get(id: string): Promise<N8nWorkflow> {
    return this.http.get<N8nWorkflow>(`/workflows/${id}`);
  }

  async create(data: CreateWorkflowInput): Promise<N8nWorkflow> {
    return this.http.post<N8nWorkflow>('/workflows', data);
  }

  async update(id: string, data: UpdateWorkflowInput): Promise<N8nWorkflow> {
    return this.http.put<N8nWorkflow>(`/workflows/${id}`, data);
  }

  async delete(id: string): Promise<void> {
    return this.http.delete(`/workflows/${id}`);
  }

  async activate(id: string): Promise<N8nWorkflow> {
    return this.http.post<N8nWorkflow>(`/workflows/${id}/activate`);
  }

  async deactivate(id: string): Promise<N8nWorkflow> {
    return this.http.post<N8nWorkflow>(`/workflows/${id}/deactivate`);
  }

  async updateTags(id: string, tags: Array<{ id: string }>): Promise<N8nTagRef[]> {
    return this.http.put<N8nTagRef[]>(`/workflows/${id}/tags`, tags);
  }

  async clone(baseId: string, input: CloneWorkflowInput): Promise<CloneWorkflowResult> {
    const baseWorkflow = await this.get(baseId);

    const nodes = baseWorkflow.nodes.map((node) => {
      if (!node.webhookId) return node;
      return {
        ...node,
        webhookId: randomUUID(),
        parameters: { ...node.parameters, path: randomUUID() },
      };
    });

    const {
      executionOrder,
      saveManualExecutions,
      errorWorkflow,
      timezone,
      saveExecutionProgress,
      saveDataSuccessExecution,
      saveDataErrorExecution,
    } = baseWorkflow.settings ?? {};

    const settings = {
      executionOrder,
      saveManualExecutions,
      errorWorkflow,
      timezone,
      saveExecutionProgress,
      saveDataSuccessExecution,
      saveDataErrorExecution,
    };

    const workflow = await this.create({
      name: input.name,
      nodes,
      connections: baseWorkflow.connections,
      settings,
    });

    if (input.tagIds.length > 0) {
      await this.updateTags(workflow.id, input.tagIds.map((id) => ({ id })));
    }

    return { workflow, baseWorkflowName: baseWorkflow.name };
  }
}
