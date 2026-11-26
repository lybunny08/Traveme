-- Met à jour uniquement les photos des destinations de démonstration.
-- À exécuter dans l'éditeur SQL de la base de production.

BEGIN;

UPDATE destinations
SET images = ARRAY[
  '/images/destinations/santorini-paradise-1.jpg',
  '/images/destinations/santorini-paradise-2.jpg'
]::text[]
WHERE slug = 'santorini-paradise';

UPDATE destinations
SET images = ARRAY[
  '/images/destinations/swiss-alps-adventure-1.jpg',
  '/images/destinations/swiss-alps-adventure-2.jpg'
]::text[]
WHERE slug = 'swiss-alps-adventure';

UPDATE destinations
SET images = ARRAY[
  '/images/destinations/tokyo-city-lights-1.jpg',
  '/images/destinations/tokyo-city-lights-2.jpg'
]::text[]
WHERE slug = 'tokyo-city-lights';

UPDATE destinations
SET images = ARRAY[
  '/images/destinations/maasai-mara-safari-1.jpg',
  '/images/destinations/maasai-mara-safari-2.jpg'
]::text[]
WHERE slug = 'maasai-mara-safari';

UPDATE destinations
SET images = ARRAY[
  '/images/destinations/parisian-romance-1.jpg',
  '/images/destinations/parisian-romance-2.jpg'
]::text[]
WHERE slug = 'parisian-romance';

UPDATE destinations
SET images = ARRAY[
  '/images/destinations/bali-wellness-retreat-1.jpg',
  '/images/destinations/bali-wellness-retreat-2.jpg'
]::text[]
WHERE slug = 'bali-wellness-retreat';

UPDATE destinations
SET images = ARRAY[
  '/images/destinations/dubai-luxury-escape-1.jpg',
  '/images/destinations/dubai-luxury-escape-2.jpg'
]::text[]
WHERE slug = 'dubai-luxury-escape';

UPDATE destinations
SET images = ARRAY[
  '/images/destinations/great-barrier-reef-dive-1.jpg',
  '/images/destinations/great-barrier-reef-dive-2.jpg'
]::text[]
WHERE slug = 'great-barrier-reef-dive';

COMMIT;

SELECT slug, images
FROM destinations
WHERE slug IN (
  'santorini-paradise',
  'swiss-alps-adventure',
  'tokyo-city-lights',
  'maasai-mara-safari',
  'parisian-romance',
  'bali-wellness-retreat',
  'dubai-luxury-escape',
  'great-barrier-reef-dive'
)
ORDER BY slug;
