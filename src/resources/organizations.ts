import { HttpClient } from '../utils';
import type {
  Organization,
  UpdateOrganizationRequest,
  UpdateOrganizationProfileRequest,
  OrganizationProfile,
} from '../types';

/**
 * Organizations resource for managing the current organization
 */
export class Organizations {
  constructor(private readonly http: HttpClient) {}

  /**
   * Get the current authenticated organization
   *
   * @returns Organization details
   *
   * @example
   * ```typescript
   * const org = await client.organizations.get();
   * console.log(org.name); // 'Acme Corp'
   * ```
   */
  async get(): Promise<Organization> {
    return this.http.get<Organization>('/organizations');
  }

  /**
   * Update the current organization
   *
   * @param data - Fields to update
   * @returns Updated organization
   *
   * @example
   * ```typescript
   * const org = await client.organizations.update({
   *   name: 'Acme Corp Updated',
   *   phone: '0812345678'
   * });
   * ```
   */
  async update(data: UpdateOrganizationRequest): Promise<Organization> {
    return this.http.patch<Organization>('/organizations', data as unknown as Record<string, unknown>);
  }

  /**
   * Change the organization's own name and logo. Works with the organization's
   * API key (a signed call); a session needs the organization-settings
   * permission. The logo shows in the TMS app's header and on the tracking page.
   *
   * @example
   * ```typescript
   * import { readFileSync } from 'fs';
   * const logo = readFileSync('logo.png').toString('base64');
   * const profile = await client.organizations.updateProfile({
   *   name: '阿明物流',
   *   logo: { content_type: 'image/png', data: logo },
   * });
   * // Remove the logo
   * await client.organizations.updateProfile({ logo: null });
   * ```
   */
  async updateProfile(data: UpdateOrganizationProfileRequest): Promise<OrganizationProfile> {
    return this.http.patch<OrganizationProfile>('/organizations/profile', data as unknown as Record<string, unknown>);
  }
}
