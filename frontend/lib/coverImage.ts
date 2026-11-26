// Images returned by the API can point to remote files that are no longer
// available. Prefer the local, attribution-cleared photography for known trips.
const coversBySlug: Record<string, string> = {
  "food-lovers-guide-tokyo": "/images/destinations/tokyo-city-lights-1.jpg",
  "essential-travel-tips-first-time-flyers": "/images/destinations/swiss-alps-adventure-1.jpg",
  "top-10-travel-destinations-2025": "/images/destinations/santorini-paradise-1.jpg",
};

const destinationImagesBySlug: Record<string, string[]> = {
  "santorini-paradise": [
    "/images/destinations/santorini-paradise-1.jpg",
    "/images/destinations/santorini-paradise-2.jpg",
  ],
  "swiss-alps-adventure": [
    "/images/destinations/swiss-alps-adventure-1.jpg",
    "/images/destinations/swiss-alps-adventure-2.jpg",
  ],
  "tokyo-city-lights": [
    "/images/destinations/tokyo-city-lights-1.jpg",
    "/images/destinations/tokyo-city-lights-2.jpg",
  ],
  "maasai-mara-safari": [
    "/images/destinations/maasai-mara-safari-1.jpg",
    "/images/destinations/maasai-mara-safari-2.jpg",
  ],
  "parisian-romance": [
    "/images/destinations/parisian-romance-1.jpg",
    "/images/destinations/parisian-romance-2.jpg",
  ],
  "bali-wellness-retreat": [
    "/images/destinations/bali-wellness-retreat-1.jpg",
    "/images/destinations/bali-wellness-retreat-2.jpg",
  ],
  "dubai-luxury-escape": [
    "/images/destinations/dubai-luxury-escape-1.jpg",
    "/images/destinations/dubai-luxury-escape-2.jpg",
  ],
  "great-barrier-reef-dive": [
    "/images/destinations/great-barrier-reef-dive-1.jpg",
    "/images/destinations/great-barrier-reef-dive-2.jpg",
  ],
};

export function blogCover(cover?: string, slug?: string): string {
  if (cover?.startsWith("/")) return cover;
  if (slug && coversBySlug[slug]) return coversBySlug[slug];
  return "/images/destinations/parisian-romance-1.jpg";
}

export function destinationImages(images?: string[], slug?: string): string[] {
  if (slug && destinationImagesBySlug[slug]) return destinationImagesBySlug[slug];
  return images?.length ? images : ["/images/destinations/parisian-romance-1.jpg"];
}

export function destinationCover(images?: string[], slug?: string): string {
  return destinationImages(images, slug)[0];
}
