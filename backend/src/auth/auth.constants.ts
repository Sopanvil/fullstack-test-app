/** Имя HttpOnly-cookie с JWT (должно совпадать в strategy / controller). */
export const AUTH_COOKIE_NAME = 'access_token';

export const authCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  path: '/',
  maxAge: 24 * 60 * 60 * 1000,
};
