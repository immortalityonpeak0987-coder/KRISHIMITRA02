import cors from 'cors';
import { config } from './env.js';

export function configureCors() {
  const envOrigins = [
    ...(config.frontendUrls || []),
    process.env.FRONTEND_URL,
    process.env.APP_URL,
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null,
    process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : null
  ]
    .filter(Boolean)
    .map(u => String(u).replace(/\/$/, ''));

  return cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (e.g. mobile apps, curl, server-to-server health checks)
      if (!origin) return callback(null, true);

      const normalizedOrigin = origin.replace(/\/$/, '');
      const isAllowed = envOrigins.includes(normalizedOrigin);

      if (isAllowed || !config.isProduction) {
        callback(null, true);
      } else {
        const error = new Error(`CORS policy violation: Origin '${origin}' is not authorized.`);
        error.statusCode = 403;
        callback(error);
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Guest-Session-Id', 'Accept', 'X-Requested-With'],
    exposedHeaders: ['X-Guest-Session-Id', 'X-Total-Count', 'RateLimit-Limit', 'RateLimit-Remaining'],
    maxAge: 86400 // Cache preflight requests for 24 hours
  });
}
