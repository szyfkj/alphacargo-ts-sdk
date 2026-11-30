import { HttpClient } from '../utils';
import type {
  PaginatedResponse,
  RateCard,
  CreateRateCardRequest,
  UpdateRateCardRequest,
  ListRateCardsParams,
} from '../types';

/**
 * RateCards resource for managing rate cards
 */
export class RateCards {
  constructor(private readonly http: HttpClient) {}

  /**
   * List rate cards with optional filters
   *
   * @param params - Query parameters for filtering
   * @returns A page of rate cards (`data`, `total`, `page`, …), newest first;
   *   `page` and `pageSize` choose the page, `listAll` reads all of them
   *
   * @example
   * ```typescript
   * const { data: rateCards } = await client.rateCards.list({
   *   service_id: 'service-uuid'
   * });
   * ```
   */
  async list(params?: ListRateCardsParams): Promise<PaginatedResponse<RateCard>> {
    return this.http.get<PaginatedResponse<RateCard>>('/rate-cards', params as Record<string, unknown>);
  }

  /**
   * Every rate card that matches, read page by page. `list` returns one page
   * (50 cards unless `pageSize` says otherwise), and a price list with a card
   * per tier is usually more than that.
   *
   * The pages are read one after another, newest first, and not as one
   * snapshot: each card comes back once, but a card deleted while the read is
   * under way can make a card of a later page be skipped. Read again where
   * the list must be complete while someone is editing it.
   *
   * @param params - The filters of `list`
   * @returns All matching rate cards, newest first
   *
   * @example
   * ```typescript
   * const cards = await client.rateCards.listAll();
   * ```
   */
  async listAll(params?: Omit<ListRateCardsParams, 'page' | 'pageSize'>): Promise<RateCard[]> {
    const cards = new Map<string, RateCard>();
    for (let page = 1; ; page++) {
      const result = await this.list({ ...params, page, pageSize: 100 });
      for (const card of result.data) cards.set(card.id, card);
      // An API older than paging answers page 1 to every request: stop when a page adds nothing.
      if (page >= result.totalPages || result.data.length === 0 || result.page !== page) break;
    }
    return [...cards.values()];
  }

  /**
   * Get a single rate card by ID
   *
   * @param id - Rate card ID
   * @returns Rate card details
   *
   * @example
   * ```typescript
   * const rateCard = await client.rateCards.get('rate-card-uuid');
   * console.log(rateCard.unit_price); // 50.00
   * ```
   */
  async get(id: string): Promise<RateCard> {
    return this.http.get<RateCard>(`/rate-cards/${encodeURIComponent(id)}`);
  }

  /**
   * Create a new rate card
   *
   * @param data - Rate card creation data
   * @returns Created rate card
   *
   * @example
   * ```typescript
   * const rateCard = await client.rateCards.create({
   *   name: 'Express Delivery',
   *   unit_price: 75.00,
   *   service_id: 'service-uuid',
   *   description: 'Same-day delivery rate'
   * });
   * ```
   */
  async create(data: CreateRateCardRequest): Promise<RateCard> {
    return this.http.post<RateCard>('/rate-cards', data as unknown as Record<string, unknown>);
  }

  /**
   * Update a rate card
   *
   * @param id - Rate card ID
   * @param data - Fields to update
   * @returns Updated rate card
   *
   * @example
   * ```typescript
   * await client.rateCards.update('rate-card-uuid', {
   *   unit_price: 80.00,
   *   name: 'Premium Express Delivery'
   * });
   * ```
   */
  async update(id: string, data: UpdateRateCardRequest): Promise<RateCard> {
    return this.http.patch<RateCard>(`/rate-cards/${encodeURIComponent(id)}`, data as unknown as Record<string, unknown>);
  }

  /**
   * Delete a rate card
   *
   * @param id - Rate card ID
   */
  async delete(id: string): Promise<void> {
    await this.http.delete(`/rate-cards/${encodeURIComponent(id)}`);
  }
}
