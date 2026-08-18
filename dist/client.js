"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HttpClient = void 0;
const axios_1 = __importDefault(require("axios"));
const errors_1 = require("./errors");
class HttpClient {
    constructor(config) {
        this.axios = axios_1.default.create({
            baseURL: `${config.baseUrl}/api/v1`,
            headers: {
                'X-N8N-API-KEY': config.apiKey,
                'Content-Type': 'application/json',
                ...(config.internalSecret
                    ? { 'X-App-Internal-Secret': config.internalSecret }
                    : {}),
            },
        });
        this.axios.interceptors.response.use((response) => response, (error) => {
            if (error.config?.headers) {
                delete error.config.headers['X-N8N-API-KEY'];
                delete error.config.headers['X-App-Internal-Secret'];
            }
            throw new errors_1.N8nApiError(error.message, {
                status: error.response?.status,
                data: error.response?.data,
                method: error.config?.method,
                url: error.config?.url,
            });
        });
    }
    async get(path, params) {
        const res = await this.axios.get(path, { params });
        return res.data;
    }
    async post(path, data) {
        const res = await this.axios.post(path, data);
        return res.data;
    }
    async put(path, data) {
        const res = await this.axios.put(path, data);
        return res.data;
    }
    async delete(path) {
        const res = await this.axios.delete(path);
        return res.data;
    }
}
exports.HttpClient = HttpClient;
//# sourceMappingURL=client.js.map