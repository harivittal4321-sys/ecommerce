/**
 * Fallback API types — OpenAPI codegen was skipped or failed.
 * Workers should still implement routes from openapi.yaml.
 */
export interface paths {
  '/api/health': {
    get: {
      responses: {
        200: { content: { 'application/json': { ok: boolean; timestamp: string } } }
      }
    }
  }
  [path: string]: {
    [method: string]: {
      responses: { [status: string]: { content?: { 'application/json': unknown } } }
    }
  }
}
