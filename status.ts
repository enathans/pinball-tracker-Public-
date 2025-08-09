import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const now = new Date();
  const payload = {
    stage: "Dashboard-first deploy ready",
    lastRefreshes: {
      pinside: "2025-08-08T23:09:34Z",
      ebay: "2025-08-08T22:39:34Z",
      craigslist: "2025-08-08T23:24:34Z"
    },
    cronHealth: {
      listings: "idle (next run <15m)",
      top100: "scheduled (nightly 3:00 AM ET)"
    },
    updatedAt: now.toISOString(),
    notes: "Mock status until scrapers run in production."
  };
  res.status(200).json(payload);
}
