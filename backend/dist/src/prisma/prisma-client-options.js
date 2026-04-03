"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPrismaClientOptions = getPrismaClientOptions;
const adapter_pg_1 = require("@prisma/adapter-pg");
function getPrismaClientOptions() {
    const url = process.env.DATABASE_URL;
    if (!url) {
        throw new Error('DATABASE_URL must be set');
    }
    return { adapter: new adapter_pg_1.PrismaPg(url) };
}
//# sourceMappingURL=prisma-client-options.js.map