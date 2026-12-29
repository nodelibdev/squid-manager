// Normalize APP_PREFIX: "/nginx-wl/" -> "nginx-wl", "" -> no prefix
const raw = process.env.APP_PREFIX || '';
export const APP_PREFIX = raw.replace(/^\/+|\/+$/g, '');

if (APP_PREFIX && !/^[A-Za-z0-9._~-]+(\/[A-Za-z0-9._~-]+)*$/.test(APP_PREFIX)) {
  throw new Error(`Invalid APP_PREFIX: "${raw}"`);
}

// API is served at /<prefix>/api (or /api when no prefix is set)
export const API_PREFIX = APP_PREFIX ? `${APP_PREFIX}/api` : 'api';
