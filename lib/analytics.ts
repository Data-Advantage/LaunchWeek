// Custom event tracking hook. @vercel/analytics only works on Vercel; the site now
// runs on Cloudflare, where page views come from Cloudflare Web Analytics.
// Kept as a no-op so call sites stay in place for a future event pipeline.
export function track(_event: string, _properties?: Record<string, string | number | boolean | null>): void {}
