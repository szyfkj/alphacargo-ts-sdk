import { HttpClient } from '../utils';
import type { SenderAccountType, CreateSenderAccountTypeRequest, UpdateSenderAccountTypeRequest } from '../types';

/**
 * SenderAccountTypes resource: the organization's customer segments.
 *
 * A type's `key` is what a sender account's `type`, a billing profile's and a
 * rate card's `sender_account_type` hold. Every organization starts with
 * `retail`, `wholesale`, `vip` and `e-commerce`, and can add its own.
 */
export class SenderAccountTypes {
  constructor(private readonly http: HttpClient) {}

  /**
   * List the organization's types, in their order.
   *
   * @example
   * ```typescript
   * const { data } = await client.senderAccountTypes.list({ is_active: true });
   * ```
   */
  async list(params?: { is_active?: boolean }): Promise<{ data: SenderAccountType[] }> {
    return this.http.get<{ data: SenderAccountType[] }>('/sender-account-types', params as Record<string, unknown>);
  }

  /**
   * Add a type. Leave `key` out to have one generated (a name in Chinese or
   * Thai has no lowercase ASCII key to offer).
   *
   * @example
   * ```typescript
   * const type = await client.senderAccountTypes.create({ label: '老客户' });
   * console.log(type.key); // e.g. "t-3f9a1c0e"
   * ```
   */
  async create(data: CreateSenderAccountTypeRequest): Promise<SenderAccountType> {
    return this.http.post<SenderAccountType>('/sender-account-types', data as unknown as Record<string, unknown>);
  }

  /** Change a type's label, order or whether it is active. The key never changes. */
  async update(id: string, data: UpdateSenderAccountTypeRequest): Promise<SenderAccountType> {
    return this.http.patch<SenderAccountType>(`/sender-account-types/${encodeURIComponent(id)}`, data as unknown as Record<string, unknown>);
  }

  /** Remove a type nothing names (409 `type_in_use` otherwise). */
  async delete(id: string): Promise<void> {
    await this.http.delete(`/sender-account-types/${encodeURIComponent(id)}`);
  }
}
