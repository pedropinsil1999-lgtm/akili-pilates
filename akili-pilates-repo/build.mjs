// Gera index.html a partir de index.template.html + config.json.
// Uso: node build.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const cfg = JSON.parse(readFileSync(new URL('./config.json', import.meta.url), 'utf8'));
let html = readFileSync(new URL('./index.template.html', import.meta.url), 'utf8');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const digits = String(cfg.whatsapp || '').replace(/\D/g, '');
const waUrl = `https://wa.me/${digits}?text=${encodeURIComponent(cfg.mensagemWhatsapp)}`;
const mapUrl = 'https://www.openstreetmap.org/search?query=' + encodeURIComponent(`${cfg.rua} ${cfg.bairro} ${cfg.cidade}`);

const confirmed = cfg.horarios_confirmado === true;
const hoursDl = cfg.horarios
  .map((h) => `<dt data-days="${h.dias_attr}">${esc(h.dias)}</dt><dd>${esc(h.horas)}</dd>`)
  .join('');
const heroHours = cfg.horarios.slice(0, 2)
  .map((h, i) => `${i ? h.dias.charAt(0).toLowerCase() + h.dias.slice(1) : h.dias} das ${h.horas}`).join(', ') + '.';

const g = cfg.google || {};
const ratingRow = g.mostrar === true
  ? `<li><span>Nota no Google</span><span ${'data-assumed'}>${esc(g.nota)}, ${esc(g.avaliacoes)} avaliações</span></li>`
  : '';

const partners = [cfg.aceitaWellhub && 'Wellhub', cfg.aceitaTotalPass && 'TotalPass'].filter(Boolean);
let plansText = (cfg.planos && cfg.planos.length)
  ? cfg.planos.map((p) => `${p.nome} ${p.preco || ''}`.trim()).join(', ')
  : 'Sob consulta, pelo WhatsApp';
if (partners.length) plansText += `. Aceitamos ${partners.join(' e ')}`;

const amen = (cfg.estrutura || []).filter((e) => e.confirmado === true);
const amenitiesSection = amen.length
  ? `  <section class="section" id="estrutura" aria-labelledby="estrutura-h">
    <div class="wrap">
      <div class="section-head"><h2 id="estrutura-h">Estrutura do estúdio</h2></div>
      <ul class="rows">${amen.map((e) => `<li><span class="rows__name">${esc(e.item)}</span></li>`).join('')}</ul>
    </div>
  </section>
`
  : '';

const revs = (cfg.avaliacoes || []).filter((r) => r.nome && r.texto);
const reviewsSection = revs.length
  ? `  <section class="section" id="avaliacoes" aria-labelledby="avaliacoes-h">
    <div class="wrap">
      <div class="section-head"><h2 id="avaliacoes-h">Avaliações no Google</h2></div>
      <div class="grid">${revs.map((r) => `<figure class="quote span-4"><blockquote>${esc(r.texto)}</blockquote><figcaption>${esc(r.nome)}</figcaption></figure>`).join('')}</div>
    </div>
  </section>
`
  : '';

const instagramLink = cfg.instagram
  ? `<a href="https://www.instagram.com/${encodeURIComponent(cfg.instagram)}/" aria-label="Instagram do ${esc(cfg.nome)}" rel="noopener"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg></a>`
  : '';

const jsonld = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'HealthClub',
  name: cfg.nome,
  address: { '@type': 'PostalAddress', streetAddress: cfg.rua, addressLocality: cfg.cidade, addressRegion: cfg.uf, addressCountry: 'BR' },
  sameAs: cfg.instagram ? [`https://www.instagram.com/${cfg.instagram}/`] : undefined
});

const map = {
  waUrl, mapUrl, rua: cfg.rua, bairro: cfg.bairro,
  hoursDl, heroHours,
  heroAssumed: confirmed ? '' : 'data-assumed',
  hoursAssumed: confirmed ? '' : 'data-assumed',
  openNow: confirmed ? '<div class="visit__head"><p class="t-small" data-open-now></p></div>' : '',
  ratingRow, plansText, amenitiesSection, reviewsSection, instagramLink, jsonld
};
html = html.replace(/\{\{(\w+)\}\}/g, (_, k) => (k in map ? map[k] : `{{${k}}}`));
const left = html.match(/\{\{\w+\}\}/g);
if (left) throw new Error('placeholders sem valor: ' + left.join(', '));
writeFileSync(new URL('./index.html', import.meta.url), html);
console.log('index.html gerado');
