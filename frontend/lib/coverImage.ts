// Blog covers returned by the API can point to remote images that are no longer
// available. Prefer local, attribution-cleared photography instead.
const coversBySlug: Record<string, string> = {
  "food-lovers-guide-tokyo": "/images/destinations/tokyo-city-lights-1.jpg",
  "essential-travel-tips-first-time-flyers": "/images/destinations/swiss-alps-adventure-1.jpg",
  "top-10-travel-destinations-2025": "/images/destinations/santorini-paradise-1.jpg",
};

export function blogCover(cover?: string, slug?: string): string {
  if (cover?.startsWith("/")) return cover;
  if (slug && coversBySlug[slug]) return coversBySlug[slug];
  return "/images/destinations/parisian-romance-1.jpg";
}
