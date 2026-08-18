"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.N8nClient = void 0;
const client_1 = require("./client");
const WorkflowsResource_1 = require("./resources/WorkflowsResource");
const CredentialsResource_1 = require("./resources/CredentialsResource");
const TagsResource_1 = require("./resources/TagsResource");
class N8nClient {
    constructor(config) {
        const http = new client_1.HttpClient(config);
        this.workflows = new WorkflowsResource_1.WorkflowsResource(http);
        this.credentials = new CredentialsResource_1.CredentialsResource(http);
        this.tags = new TagsResource_1.TagsResource(http);
    }
}
exports.N8nClient = N8nClient;
//# sourceMappingURL=N8nClient.js.map