"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authCookieOptions = exports.AUTH_COOKIE_NAME = void 0;
exports.AUTH_COOKIE_NAME = 'access_token';
exports.authCookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 24 * 60 * 60 * 1000,
};
//# sourceMappingURL=auth.constants.js.map