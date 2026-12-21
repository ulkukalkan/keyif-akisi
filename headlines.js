const fs = require('fs');
const c = JSON.parse(fs.readFileSync('public/cache.json', 'utf8'));
const TAGS = [['sciencedaily', 'Bilim'], ['nasa.gov', 'Uzay'], ['theverge', 'Teknoloji'], ['techcrunch', 'Yapay zekâ'], ['fashionista', 'Moda'], ['vogue', 'Moda'], ['robbreport', 'Lüks'], ['news.google', 'Paten'], ['pianodao', 'Piyano'], ['closetcore', 'Dikifl'], ['so-sew-easy', 'Dikifl'], ['marginalian', 'Gelişim'], ['tinybuddha', 'Gelişim'], ['zenhabits', 'Gelişim'], ['goodnewsnetwork', 'İyi haber'], ['reactormag', 'Bilim kurgu'], ['goodereader', 'Kobo']];
const tag = u => { const t = TAGS.find(x => String(u).includes(x[0])); return t ? t[1].replace('Dikifl', 'Dikiş') : 'Haber'; };
const items = [];
for (const s of c.sources) {
  const list = (s.articles || []).filter(a => a.title && a.link && a.publishedOn).sort((a, b) => new Date(b.publishedOn) - new Date(a.publishedOn)).slice(0, 3);
  for (const a of list) items.push({ t: String(a.title).slice(0, 90), l: a.link, k: tag(s.feedUrl), d: new Date(a.publishedOn).getTime() });
}
items.sort((a, b) => b.d - a.d);
fs.writeFileSync('public/headlines.json', JSON.stringify({ items: items.slice(0, 45) }));
