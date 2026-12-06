// Walk-through gallery at the end of the About tour: the photographs jonny sells
// (licensing). Frames link to the matching gallery on jonnybyrne.com.
// Images live in public/gallery/ (resized copies of the site originals).
export interface GalleryPhoto {
  file: string
  title: string
  place: string
  slug: string
  orient: 'landscape' | 'portrait'
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    file: 'yosemite-taft-point.jpg',
    title: 'Last Light at Taft Point',
    place: 'Yosemite National Park · California',
    slug: 'yosemite',
    orient: 'portrait',
  },
  {
    file: 'banff-aurora.jpg',
    title: 'Aurora over the Bow Valley',
    place: 'Banff National Park · Alberta',
    slug: 'banff',
    orient: 'landscape',
  },
  {
    file: 'glacier-lake-mcdonald.jpg',
    title: 'Lake McDonald, Perfectly Still',
    place: 'Glacier National Park · Montana',
    slug: 'glacier',
    orient: 'landscape',
  },
  {
    file: 'grand-teton-oxbow.jpg',
    title: 'Oxbow Bend in the Morning',
    place: 'Grand Teton National Park · Wyoming',
    slug: 'grand-teton',
    orient: 'landscape',
  },
  {
    file: 'yellowstone-bison.jpg',
    title: 'Local Traffic',
    place: 'Yellowstone National Park · Wyoming',
    slug: 'yellowstone',
    orient: 'portrait',
  },
  {
    file: 'banff-elk.jpg',
    title: 'Elk under Cascade Mountain',
    place: 'Banff National Park · Alberta',
    slug: 'banff',
    orient: 'portrait',
  },
  {
    file: 'olympic-hoh-rainforest.jpg',
    title: 'The Hoh Rainforest',
    place: 'Olympic National Park · Washington',
    slug: 'olympic',
    orient: 'portrait',
  },
  {
    file: 'ausangate-alpacas.jpg',
    title: 'Alpacas at Altitude',
    place: 'Ausangate · Peru',
    slug: 'ausangate',
    orient: 'portrait',
  },
]

export const galleryUrl = (slug: string) => `https://jonnybyrne.com/gallery/${slug}`
