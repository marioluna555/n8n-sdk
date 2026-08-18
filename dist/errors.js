"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.N8nApiError = void 0;
class N8nApiError extends Error {
    constructor(message, details) {
        super(message);
        this.name = 'N8nApiError';
        this.status = details?.status;
        this.data = details?.data;
        this.method = details?.method;
        this.url = details?.url;
        Object.setPrototypeOf(this, new.target.prototype);
    }
}
exports.N8nApiError = N8nApiError;
//# sourceMappingURL=errors.js.map