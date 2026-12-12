import { HttpClient } from '../utils';
import type { Service, ListServicesParams, SelectableServicesRequest, SelectableServicesResponse, CreateServiceRequest, UpdateServiceRequest, SellerBinding, UpdateSellerMarkupRequest } from '../types';

/**
 * Services resource: the organization's services, each with the
 * selector that chooses it for a waybill. With `rateCards` this is the
 * organization's price list — e.g. an agent's route tiers, each a service whose
 * selector tests the route and a chargeable-weight band.
 */
export class Services {
  constructor(private readonly http: HttpClient) {}

  /**
   * List the organization's services, by name.
   *
   * @example
   * ```typescript
   * const services = await client.services.list();
   * const tiers = services.filter((s) =>
   *   s.selector?.conditions.some((c) => c.field === 'route_id' && c.value === routeId));
   * ```
   */
  async list(params?: ListServicesParams): Promise<Service[]> {
    return this.http.get<Service[]>('/services', params as Record<string, unknown>);
  }

  /**
   * The transport services a customer can choose for cargo going to a
   * destination, before it is weighed: for a consolidation request or a fee
   * calculator. A service is listed when its selector still admits the cargo on
   * what is known by then (route, customer type, category, tags); conditions on
   * weight, volume or piece count are left open, so every weight band of a line
   * is listed. Pass the chosen `id` as `service_id` when quoting or creating the
   * waybill: the selectors may still replace it with its sibling band.
   *
   * @example
   * ```typescript
   * const { services } = await client.services.selectable({
   *   destination_postal_code: '10110',
   *   country: 'TH',
   *   sender_account_id: customer.id,
   * });
   * ```
   */
  async selectable(data: SelectableServicesRequest = {}): Promise<SelectableServicesResponse> {
    return this.http.post<SelectableServicesResponse>('/services/selectable', data as unknown as Record<string, unknown>);
  }

  /** Get one of the organization's services. */
  async get(id: string): Promise<Service> {
    return this.http.get<Service>(`/services/${encodeURIComponent(id)}`);
  }

  /**
   * Create a transport service priced by rate cards, with the selector that
   * chooses it for a waybill. Price it with `client.rateCards.create`. A name
   * already in use is refused with `409` (`code: 'service_name_exists'`).
   *
   * @example
   * ```typescript
   * // One tier of a route's price list: up to 30 kg on the route.
   * const tier = await client.services.create({
   *   name: '泰国陆运 0–30 kg',
   *   type: 'ltl_transport',
   *   selector: { conditions: [
   *     { field: 'route_id', operator: 'equals', value: route.id },
   *     { field: 'chargeable_weight', operator: 'less_than_or_equal', value: 30 },
   *   ] },
   * });
   * ```
   */
  async create(data: CreateServiceRequest): Promise<Service> {
    return this.http.post<Service>('/services', data as unknown as Record<string, unknown>);
  }

  /**
   * Change a service: its name, rounding, what its selector tests, or retire it.
   *
   * @example
   * ```typescript
   * // Move a weight band's upper bound from 30 kg to 50 kg
   * await client.services.update(id, { selector: { conditions: [
   *   { field: 'route_id', operator: 'equals', value: route.id },
   *   { field: 'chargeable_weight', operator: 'less_than_or_equal', value: 50 },
   * ] } });
   * // Retire a service that waybills were priced on
   * await client.services.update(id, { is_active: false });
   * ```
   */
  async update(id: string, data: UpdateServiceRequest): Promise<Service> {
    return this.http.patch<Service>(`/services/${encodeURIComponent(id)}`, data as unknown as Record<string, unknown>);
  }

  /** Remove a service nothing names, with its rate cards and its own selector (409 `service_in_use` otherwise: retire it). */
  async delete(id: string): Promise<void> {
    await this.http.delete(`/services/${encodeURIComponent(id)}`);
  }

  /**
   * The sellers one of the organization's FTL services resells, each with the
   * organization's markup over that seller's price. No seller price is returned.
   */
  async listSellers(serviceId: string): Promise<SellerBinding[]> {
    const res = await this.http.get<{ data: SellerBinding[] }>(`/services/${encodeURIComponent(serviceId)}/sellers`);
    return res.data;
  }

  /**
   * Set the organization's markup over one seller of its FTL service. Quotes
   * from then on price `seller price × (1 + markup_rate) + markup_fixed`: an
   * Agent Workbench agent's last-mile markup, passed on to its customer.
   *
   * @example
   * ```typescript
   * const [binding] = await client.services.listSellers(serviceId);
   * await client.services.updateSellerMarkup(serviceId, binding.id, { markup_rate: 0.1, markup_fixed: 50 });
   * ```
   */
  async updateSellerMarkup(serviceId: string, bindingId: string, data: UpdateSellerMarkupRequest): Promise<SellerBinding> {
    const res = await this.http.patch<{ data: SellerBinding }>(
      `/services/${encodeURIComponent(serviceId)}/sellers/${encodeURIComponent(bindingId)}`,
      data as unknown as Record<string, unknown>,
    );
    return res.data;
  }
}
