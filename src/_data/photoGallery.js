// The one Gallery page (/photo-gallery/), in the pattern of the Flambeaux gallery: sections with jump links at the top.
// Photos come from the old WordPress gallery pages (now redirected here, lib/gallery-consolidation.json).
// Professional photos (docs/LARGE-PHOTOS.csv) come first in each section; the same photo never shows twice.
// "Fine Products" is left out (Andre', 2026-12-01).
const fs = require('node:fs');
const { load } = require('../../lib/wp.js');

const GOOD = new Set(fs.readFileSync('docs/LARGE-PHOTOS.csv', 'utf8').split('\n').slice(1)
  .map(l => (l.split(',')[2] || '').split('/').pop()).filter(Boolean));
const file = u => String(u || '').split('?')[0].split('/').pop().replace(/-\d+x\d+(?=\.\w+$)/, '').toLowerCase();

const SECTIONS = [
  { id: 'homes', title: 'On homes', line: 'Copper awnings over front doors, windows and patios, from New Orleans cottages to Northshore homes.',
    shop: { label: 'Shop copper awnings', url: '/product-category/copper-awnings/' } },
  { id: 'storefronts', title: 'Storefronts & businesses', line: 'Matched awnings across storefronts, restaurants and offices, many built to custom sizes and shapes.',
    shop: { label: 'Ask about commercial work', url: '/commercial-awnings/' } },
  { id: 'up-close', title: 'Up close', line: 'Awnings, chimney caps, cupolas, louvers and vents, photographed as they leave the shop.',
    shop: { label: 'Shop all products', url: '/products/' } },
  { id: 'shop-photos', title: 'Shop photos', line: 'Inside our New Orleans shop: copper sheet cut, formed and finished by hand.',
    shop: null },
];

module.exports = async () => {
  const wp = await load();
  const moved = wp.galleryMoved;
  const bySection = Object.fromEntries(SECTIONS.map(s => [s.id, []]));
  const seen = new Set();
  for (const g of wp.galleryPages) {
    const id = (moved[g.path] || '').split('#')[1];
    if (!id || !bySection[id]) continue; // Fine Products and anything unmapped
    for (const ph of g.gallery.photos) {
      const f = file(ph.full);
      if (seen.has(f)) continue;
      seen.add(f);
      bySection[id].push({ ...ph, good: GOOD.has(String(ph.full).split('/').pop()), from: g.title.replace(/\s*Gallery$/i, '') });
    }
  }
  const sections = SECTIONS.map(s => ({ ...s, photos: bySection[s.id].sort((a, b) => b.good - a.good) })).filter(s => s.photos.length);
  return { sections, count: sections.reduce((n, s) => n + s.photos.length, 0) };
};
