export function getSiteUrl(): string {
  const url = process.env.NEXT_PUBLIC_SITE_URL || 'https://mkgproductlab.com';
  return url.replace(/\/$/, '');
}
