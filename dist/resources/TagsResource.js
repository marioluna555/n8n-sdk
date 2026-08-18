"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TagsResource = void 0;
class TagsResource {
    constructor(http) {
        this.http = http;
    }
    async get(id) {
        return this.http.get(`/tags/${id}`);
    }
    async getByName(name) {
        const res = await this.http.get('/tags', { name });
        return res.data?.[0] ?? null;
    }
    async create(name) {
        return this.http.post('/tags', { name });
    }
    async delete(id) {
        return this.http.delete(`/tags/${id}`);
    }
}
exports.TagsResource = TagsResource;
//# sourceMappingURL=TagsResource.js.map