export function safeJsonParse(value: string): unknown {
  try {
    return JSON.parse(value) as unknown;
  } catch {
    return undefined;
  }
}

/** Convierte los query params (texto) a los tipos que espera el microservicio. */
export function parseFindAllQuery(dto: {
  filters?: unknown;
  order?: unknown;
  limit?: number | string;
  offset?: number | string;
}) {
  return {
    filters:
      typeof dto.filters === 'string'
        ? safeJsonParse(dto.filters)
        : dto.filters,
    order: typeof dto.order === 'string' ? safeJsonParse(dto.order) : dto.order,
    limit: typeof dto.limit === 'string' ? parseInt(dto.limit, 10) : dto.limit,
    offset:
      typeof dto.offset === 'string' ? parseInt(dto.offset, 10) : dto.offset,
  };
}
