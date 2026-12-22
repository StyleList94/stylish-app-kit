import '@testing-library/jest-dom/vitest';

import { render } from '@/lib/test-utils';

import GasTrackerLoader from '../gas-tracker-loader';

const mockData = {
  lastBlock: '23003980',
  safeGasPrice: '10',
  averageGasPrice: '20',
  fastGasPrice: '30',
  status: 'OK',
};

// wagmi's block watcher sends its RPC requests through the same global fetch.
const countGasTrackerRequests = (requests: Parameters<typeof fetch>[]) =>
  requests.filter(([input]) => String(input).endsWith('/api/gas-tracker'))
    .length;

describe('<GasTrackerLoader />', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.unstubAllEnvs();
  });

  it('should not call fetch if origin is not set', async () => {
    vi.stubEnv('ORIGIN', undefined);
    vi.stubEnv('NODE_ENV', 'production');
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue({
      json: () => Promise.resolve(mockData),
    } as unknown as Response);
    vi.stubGlobal('fetch', fetchMock);

    const loader = await GasTrackerLoader();

    expect(fetchMock).not.toHaveBeenCalled();

    render(loader);

    expect(countGasTrackerRequests(fetchMock.mock.calls)).toBe(1);
  });

  it('should prefetch data and render component', async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue({
      json: () => Promise.resolve(mockData),
    } as unknown as Response);
    vi.stubGlobal('fetch', fetchMock);

    const loader = await GasTrackerLoader();

    expect(countGasTrackerRequests(fetchMock.mock.calls)).toBe(1);

    render(loader);

    expect(countGasTrackerRequests(fetchMock.mock.calls)).toBe(2);
  });
});
