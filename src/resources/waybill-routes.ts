import { HttpClient } from '../utils';
import type { PaginatedResponse, WaybillRoute, WaybillRouteWithLegs, ListWaybillRoutesParams, CreateWaybillRouteRequest } from '../types';

/**
 * WaybillRoutes resource: the organization's waybill routes
 */
export class WaybillRoutes {
  constructor(private readonly http: HttpClient) {}

  /**
   * List waybill routes with optional filters
   *
   * @param params - Query parameters for filtering
   * @returns A page of waybill routes (`data`, `total`, `page`, …)
   *
   * @example
   * ```typescript
   * const { data: routes } = await client.waybillRoutes.list({ search: 'BKK' });
   * ```
   */
  async list(params?: ListWaybillRoutesParams): Promise<PaginatedResponse<WaybillRoute>> {
    return this.http.get<PaginatedResponse<WaybillRoute>>('/waybill-routes', params as Record<string, unknown>);
  }

  /**
   * Get a single waybill route by ID (includes legs)
   *
   * @param id - Waybill route ID
   * @returns Waybill route with legs
   *
   * @example
   * ```typescript
   * const route = await client.waybillRoutes.get('route-uuid');
   * console.log(route.legs);
   * ```
   */
  async get(id: string): Promise<WaybillRouteWithLegs> {
    return this.http.get<WaybillRouteWithLegs>(`/waybill-routes/${encodeURIComponent(id)}`);
  }

  /**
   * Create a route. `code` is unique within the organization: a code already in
   * use is refused with `409` (`code: 'route_code_exists'`). Legs are added in
   * the TMS route settings.
   *
   * @example
   * ```typescript
   * const route = await client.waybillRoutes.create({ code: 'TH-LAND', name: '泰国陆运', description: '7–10 天' });
   * ```
   */
  async create(data: CreateWaybillRouteRequest): Promise<WaybillRoute> {
    return this.http.post<WaybillRoute>('/waybill-routes', data as unknown as Record<string, unknown>);
  }
}
