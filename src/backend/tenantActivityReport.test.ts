jest.mock('../apiFetcher', () => ({
  apiFetcher: jest.fn().mockResolvedValue({}),
}));

import { apiFetcher } from '../apiFetcher';
import process from './process';
import tenantActivityReport from './tenantActivityReport';

const apiUrl = 'https://backend.memori.ai/api/v2';
const authToken = '768b9654-e781-4c3c-81fa-ae1529d1bfbe';

describe('backend/tenantActivityReport api', () => {
  const api = tenantActivityReport(apiUrl);
  const processApi = process(apiUrl);

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('startTenantActivityReport posts specs to TenantActivityReport', async () => {
    const specs = {
      periodStart: '2026-11-01T00:00:00.000Z',
      periodEnd: '2026-12-01T00:00:00.000Z',
      onlyAdminUsers: false,
      nonGiverSessions: true,
    };

    await api.startTenantActivityReport(authToken, specs);

    expect(apiFetcher).toHaveBeenCalledWith(
      `/TenantActivityReport/${authToken}`,
      {
        apiUrl,
        method: 'POST',
        body: specs,
      }
    );
  });

  it('getTenantProcesses accepts TenantActivityReport processType', async () => {
    await processApi.getTenantProcesses(authToken, 'TenantActivityReport');

    expect(apiFetcher).toHaveBeenCalledWith(
      `/TenantProcesses/${authToken}/TenantActivityReport`,
      {
        apiUrl,
        method: 'GET',
      }
    );
  });
});
