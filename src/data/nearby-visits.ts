import visits from './nearby-visits.json';
import gallery from './nearby-gallery.json';
import practical from './nearby-practical.json';

export type VisitDetails = {
  operator: string;
  source: string;
  background: string;
  historySource?: string;
  observation: { heading: string; copy: string };
  route: string;
  photo: string;
  faq: { question: string; answer: string }[];
};

export type GalleryPhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
  author: string;
  source: string;
  license: string;
  licenseUrl?: string;
};

type PracticalGuide = {
  category: string;
  duration: string;
  hoursLabel: string;
  hours: string;
  admission: string;
  visitorUrl: string;
  phone?: string;
  intro: string;
  tips: string[];
  highlights: string[];
  steps: string[];
  visitorNotes: string;
  stay: string;
  faq: { question: string; answer: string }[];
};

const practicalDetails: Record<string, PracticalGuide | undefined> = practical;
const visitDetails: Record<string, VisitDetails> = visits;
const galleryPhotos: Record<string, GalleryPhoto | undefined> = gallery;
export function getNearbyVisit(slug: string) {
  const visit = visitDetails[slug];
  const guide = practicalDetails[slug];
  if (!visit || !guide) throw new Error(`Missing visitor details for ${slug}`);
  return { ...visit, faq: [...visit.faq, ...guide.faq], practical: guide, extraPhoto: galleryPhotos[slug] };
}
