import type { Policy } from '@autumnsgrove/shell';

export const policy: Policy = {
  cachePrefix: 'garden-shell-',
  // Always data, never cache.
  dataPaths: ['/api', '/healthz'],
};
