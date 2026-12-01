const { decode, stripTags } = require('./lib/text.js');

module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ 'src/assets': 'assets' });
  eleventyConfig.addPassthroughCopy({ 'src/favicon.ico': 'favicon.ico' });
  eleventyConfig.addWatchTarget('src/assets/');

  // Photos from WordPress go through Netlify Image CDN on Netlify (resized, WebP). Locally: the original file.
  // img(0) keeps the original size (product photos are small and must never be enlarged: CLAUDE.md decision 6).
  eleventyConfig.addFilter('img', (src, w) => {
    if (!src) return '';
    return process.env.NETLIFY ? `/.netlify/images?url=${encodeURIComponent(src)}${w === 0 ? '' : `&w=${w || 800}`}&fm=webp` : src;
  });
  // Same for every WordPress image inside page, post and product text
  eleventyConfig.addFilter('cdnImgs', html => !process.env.NETLIFY ? html : String(html || '').replace(
    /<img src="(https:\/\/(?:shop\.)?crescentcitycopper\.com\/wp-content\/[^"]+\.(?:jpe?g|png|gif|webp))"/gi,
    (m, src) => `<img src="/.netlify/images?url=${encodeURIComponent(src)}&w=1000&fm=webp"`));
  // The menu item whose URL is the longest prefix of the current page
  eleventyConfig.addFilter('activeNav', (nav, url) => (nav.filter(n => url && (url === n.url || (n.url !== '/' && url.startsWith(n.url)))).sort((a, b) => b.url.length - a.url.length)[0] || {}).url);
  eleventyConfig.addFilter('byPath', (list, p) => (list || []).find(x => x.path === p));
  eleventyConfig.addFilter('dateLong', d => new Date(d).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'America/Chicago' }));
  eleventyConfig.addFilter('isoDate', d => new Date(d).toISOString().slice(0, 10));
  eleventyConfig.addFilter('money', n => '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: Number(n) % 1 ? 2 : 0, maximumFractionDigits: 2 }));
  eleventyConfig.addFilter('decode', decode);
  eleventyConfig.addFilter('plain', s => stripTags(decode(s)));
  eleventyConfig.addFilter('truncate', (s, n) => { s = String(s || ''); return s.length > n ? s.slice(0, s.lastIndexOf(' ', n)) + '…' : s; });
  eleventyConfig.addFilter('json', v => JSON.stringify(v).replace(/</g, '\\u003c'));
  // Title tag: "[Specific descriptor] | Crescent City Copper", without doubling the brand name
  eleventyConfig.addFilter('titleTag', s => {
    s = stripTags(decode(s)).trim();
    return /crescent city copper/i.test(s) ? s : `${s} | Crescent City Copper`;
  });
  // Photos from galleries for a product or collection "installed" strip: same series first, then any awning gallery
  // "Installed" photo strips use only the professional photos (1,200 px and wider, docs/LARGE-PHOTOS.csv; Andre',
  // 2026-12-01: phone snapshots don't sell). Series match first; otherwise one photo per project so no house repeats.
  // Fewer than 4 good photos: the strip is not shown.
  const GOOD = new Set(require('node:fs').readFileSync('docs/LARGE-PHOTOS.csv', 'utf8').split('\n').slice(1)
    .map(l => (l.split(',')[2] || '').split('/').pop()).filter(Boolean));
  const isGood = ph => GOOD.has(String(ph.full || '').split('?')[0].split('/').pop());
  eleventyConfig.addFilter('goodPhotos', photos => (photos || []).filter(isGood));
  eleventyConfig.addFilter('installedPhotos', (pages, series, n) => {
    n = n || 4;
    const gals = (pages || []).filter(p => p.gallery && p.gallery.photos.length && /awning|mcvaney/i.test(p.title));
    const good = g => g.gallery.photos.filter(isGood).map(ph => ({ ...ph, page: g.path, title: g.title }));
    const same = series ? gals.filter(g => g.gallery.series === series).flatMap(good) : [];
    if (same.length >= n) return { matched: true, photos: same.slice(0, n), path: same[0].page };
    const perGallery = gals.map(good).filter(a => a.length);
    const mix = [];
    for (let i = 0; mix.length < n && i < 10; i++) for (const a of perGallery) if (a[i] && mix.length < n) mix.push(a[i]);
    return { matched: false, photos: mix.length >= n ? mix : [], path: '/photo-gallery/' };
  });
  // New local number (Andre', 2026-12-01): replaces the old one everywhere, including text that comes from WordPress
  eleventyConfig.addTransform('localPhone', (content, outputPath) => {
    if (!outputPath || !/\.(html|xml|json)$/.test(outputPath)) return content;
    return content
      .replace(/(tel:)(\+?1)?5047330331/g, '$1+15042675327')
      .replace(/\(504\)\s?733[-. ]0331/g, '504-267-5327')
      .replace(/504([-. ])733\1?0331/g, (m, sep) => sep === '.' ? '504.267.5327' : '504-267-5327');
  });
  return {
    dir: { input: 'src', includes: '_includes', data: '_data', output: '_site' },
    htmlTemplateEngine: 'njk', markdownTemplateEngine: 'njk',
  };
};
