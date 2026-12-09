import editorial from './nearby-editorial.json';
import photos from './nearby-photos.json';

type EditorialGuide = {
  slug: string;
  name: string;
  title: string;
  description: string;
  address: string;
  city: string;
  kind: 'Park' | 'Church' | 'Museum' | 'Zoo' | 'PerformingArtsTheater' | 'AmusementPark' | 'Cemetery' | 'LandmarksOrHistoricalBuildings' | 'Library';
  mapQuery: string;
  mapPlaceId: string;
  source: { name: string; url: string };
  sections: { heading: string; copy: string }[];
  faq: { question: string; answer: string }[];
  related: string[];
};

type GuidePhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
  author: string;
  source: string;
  year?: number;
  license: string;
  licenseUrl?: string;
  changed?: boolean;
};

export type Guide = EditorialGuide & { photo: GuidePhoto };

const guidePhotos: Record<string, GuidePhoto | undefined> = photos;
export const nearbyGuides: Guide[] = (editorial as EditorialGuide[]).map((guide) => {
  const photo = guidePhotos[guide.slug];
  if (!photo) throw new Error(`Missing photo for ${guide.slug}`);
  return { ...guide, photo };
});

export const nearbyPath = (slug: string) => `/nearby/${slug}/`;
