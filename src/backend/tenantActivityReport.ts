import {
  ResponseSpec,
  TenantActivityReportSpecs,
  TenantActivityReportStatus,
} from '../types';
import { apiFetcher } from '../apiFetcher';

export default (apiUrl: string) => ({
  /**
   * Starts generation of the tenant activity report ZIP.
   * Admin / SuperAdmin only.
   * @param {string} authToken - The login token.
   * @param {TenantActivityReportSpecs} specs - Period and filter parameters.
   */
  startTenantActivityReport: async (
    authToken: string,
    specs: TenantActivityReportSpecs
  ) =>
    apiFetcher(`/TenantActivityReport/${authToken}`, {
      apiUrl,
      method: 'POST',
      body: specs,
    }) as Promise<
      ResponseSpec & {
        status: TenantActivityReportStatus;
      }
    >,
});
