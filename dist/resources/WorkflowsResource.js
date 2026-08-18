"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkflowsResource = void 0;
const crypto_1 = require("crypto");
class WorkflowsResource {
    constructor(http) {
        this.http = http;
    }
    async list() {
        const res = await this.http.get('/workflows');
        return res.data ?? [];
    }
    async listByTags(tags) {
        const res = await this.http.get('/workflows', {
            tags: tags.join(','),
        });
        return res.data ?? [];
    }
    async get(id) {
        return this.http.get(`/workflows/${id}`);
    }
    async create(data) {
        return this.http.post('/workflows', data);
    }
    async update(id, data) {
        return this.http.put(`/workflows/${id}`, data);
    }
    async delete(id) {
        return this.http.delete(`/workflows/${id}`);
    }
    async activate(id) {
        return this.http.post(`/workflows/${id}/activate`);
    }
    async deactivate(id) {
        return this.http.post(`/workflows/${id}/deactivate`);
    }
    async updateTags(id, tags) {
        return this.http.put(`/workflows/${id}/tags`, tags);
    }
    async clone(baseId, input) {
        const baseWorkflow = await this.get(baseId);
        const nodes = baseWorkflow.nodes.map((node) => {
            if (!node.webhookId)
                return node;
            return {
                ...node,
                webhookId: (0, crypto_1.randomUUID)(),
                parameters: { ...node.parameters, path: (0, crypto_1.randomUUID)() },
            };
        });
        const { executionOrder, saveManualExecutions, errorWorkflow, timezone, saveExecutionProgress, saveDataSuccessExecution, saveDataErrorExecution, } = baseWorkflow.settings ?? {};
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
exports.WorkflowsResource = WorkflowsResource;
//# sourceMappingURL=WorkflowsResource.js.map