export interface N8nNodeCredential {
    id: string;
    name: string;
}
export interface N8nNode {
    id: string;
    name: string;
    type: string;
    typeVersion: number;
    position: [number, number];
    parameters: Record<string, unknown>;
    credentials?: Record<string, N8nNodeCredential>;
    webhookId?: string;
    disabled?: boolean;
    notes?: string;
    notesInFlow?: boolean;
    alwaysOutputData?: boolean;
    executeOnce?: boolean;
    retryOnFail?: boolean;
    maxTries?: number;
    waitBetweenTries?: number;
    continueOnFail?: boolean;
    onError?: string;
}
export type N8nConnectionTarget = {
    node: string;
    type: string;
    index: number;
};
export type N8nConnections = Record<string, Record<string, N8nConnectionTarget[][]>>;
export interface N8nWorkflowSettings {
    executionOrder?: 'v0' | 'v1';
    saveManualExecutions?: boolean;
    callerPolicy?: string;
    errorWorkflow?: string;
    timezone?: string;
    saveExecutionProgress?: boolean;
    saveDataSuccessExecution?: 'all' | 'none';
    saveDataErrorExecution?: 'all' | 'none';
}
export interface N8nTagRef {
    id: string;
    name?: string;
}
export interface N8nWorkflow {
    id: string;
    name: string;
    active: boolean;
    nodes: N8nNode[];
    connections: N8nConnections;
    settings?: N8nWorkflowSettings;
    tags?: N8nTagRef[];
    createdAt?: string;
    updatedAt?: string;
    versionId?: string;
}
export type CreateWorkflowInput = {
    name: string;
    nodes: N8nNode[];
    connections: N8nConnections;
    settings?: Omit<N8nWorkflowSettings, 'callerPolicy'>;
    tags?: N8nTagRef[];
};
export type UpdateWorkflowInput = Partial<CreateWorkflowInput>;
export type CloneWorkflowInput = {
    name: string;
    tagIds: string[];
};
export type CloneWorkflowResult = {
    workflow: N8nWorkflow;
    baseWorkflowName: string;
};
//# sourceMappingURL=workflow.d.ts.map