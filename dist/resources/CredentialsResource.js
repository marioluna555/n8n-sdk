"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CredentialsResource = void 0;
class CredentialsResource {
    constructor(http) {
        this.http = http;
    }
    async list() {
        const res = await this.http.get('/credentials');
        return res.data ?? [];
    }
    async getSchema(type) {
        return this.http.get(`/credentials/schema/${type}`);
    }
    async create(data) {
        return this.http.post('/credentials', data);
    }
    async delete(id) {
        return this.http.delete(`/credentials/${id}`);
    }
}
exports.CredentialsResource = CredentialsResource;
//# sourceMappingURL=CredentialsResource.js.map