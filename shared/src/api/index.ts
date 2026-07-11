import * as zod from 'zod';

/**
 * Response schema for the health check endpoint (GET /api/healthz).
 */
export const HealthCheckResponse = zod.object({
  status: zod.string(),
});

export type HealthCheckResponse = zod.infer<typeof HealthCheckResponse>;
