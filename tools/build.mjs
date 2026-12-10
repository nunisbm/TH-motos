#!/usr/bin/env node
// Gera site/index.html a partir de src/index.template.html + site/data.js.
// Uso: node tools/build.mjs   (Node 18+, sem dependências)
//
// Os cards, abas, lojas e contatos saem prontos no HTML (sem depender de JavaScript
// para aparecer), o que deixa a primeira tela rápida. O JavaScript da página só cuida
// das abas, da ficha técnica (lida de site/data.js) e do botão de compartilhar.

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'site/data.js'), 'utf8'), ctx);
const D = ctx.window.TH;
const tpl = fs.readFileSync(path.join(root, 'src/index.template.html'), 'utf8');

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#x27;' }[c]));
const money = v => 'R$ ' + String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const kind = { scooters: 'scooter elétrica', triciclos: 'triciclo elétrico', bikes: 'bike elétrica', mini: 'mini moto elétrica', patinetes: 'patinete elétrico' };
const full = p => p.name + (p.sub ? ' ' + p.sub : '');
const zap = msg => `https://wa.me/${D.whatsapp}?text=${encodeURIComponent(msg)}`;
const zapFor = p => zap(`Olá! Vi no catálogo digital da TH Motos Elétricas o modelo ${full(p)} (${money(p.price)}) e quero saber mais.`);
const zapGeneral = zap('Olá! Vim pelo catálogo digital da TH Motos Elétricas e quero tirar uma dúvida.');
const icon = (i, cls = '') => `<svg class="i${cls ? ' ' + cls : ''}" aria-hidden="true"><use href="#i-${i}"/></svg>`;

// Fotos: AVIF (leve) com WebP de reserva. Tamanhos gerados por tools/make_variants.py.
function picture(p, widths, sizes, loading, prio) {
  const base = `assets/img/${p.id}`;
  const avif = widths.map(w => `${base}-${w}.avif ${w}w`).join(', ');
  const webp = [720, 1200].map(w => `${base}-${w}.webp ${w}w`).join(', ');
  return `<picture><source type="image/avif" srcset="${avif}" sizes="${sizes}">` +
    `<img src="${base}-720.webp" srcset="${webp}" sizes="${sizes}" width="1200" height="960" loading="${loading}" decoding="async"${prio ? ' fetchpriority="high"' : ''} ` +
    `alt="${esc(full(p))}, ${kind[p.cat]}"></picture>`;
}
const badge = p => p.badge ? `<span class="badge${p.id === 'sport-x' ? ' alt' : ''}">${esc(p.badge)}</span>` : '';
const stats = p => '<ul class="stats">' + p.stats.map(s => `<li>${icon(s[0])}<div><b>${esc(s[1])}</b><span>${esc(s[2])}</span></div></li>`).join('') + '</ul>';

// Ordem da página = ordem das categorias e, dentro delas, a ordem em data.js.
// As duas primeiras fotos carregam na hora; o resto só quando chega perto da tela.
const ordered = D.categories.flatMap(c => D.products.filter(p => p.cat === c.id));
const eagerIds = ordered.slice(0, 2).map(p => p.id);

function card(p) {
  const eager = eagerIds.includes(p.id);
  const pic = picture(p, [480, 720, 960], '(min-width:1100px) 380px, (min-width:720px) 48vw, 100vw', eager ? 'eager' : 'lazy', p.id === eagerIds[0]);
  const sub = p.sub ? `<small>${esc(p.sub)}</small>` : '';
  const chips = p.chips.map(c => `<li>${esc(c)}</li>`).join('');
  return `<article class="card" id="${p.id}">` +
    `<button class="pic" type="button" data-open="${p.id}" aria-label="Ver detalhes de ${esc(full(p))}">${pic}${badge(p)}</button>` +
    `<div class="body"><div class="title"><h3>${esc(p.name)}</h3>${sub}</div>` +
    `<p class="tagline">${esc(p.tagline)}</p>${stats(p)}<ul class="chips">${chips}</ul>` +
    `<div class="buy"><div class="price"><b>${money(p.price)}</b><span>em até 18x no cartão</span></div>` +
    `<button class="spec-link" type="button" data-open="${p.id}">${icon('list')}Ficha técnica</button></div>` +
    `<a class="cta" href="${esc(zapFor(p))}" target="_blank" rel="noopener">${icon('zap', 'fill')}Chamar no WhatsApp</a></div></article>`;
}

const sections = D.categories.map(c => {
  const list = D.products.filter(p => p.cat === c.id);
  return `<section class="sec" data-cat="${c.id}" id="sec-${c.id}" aria-labelledby="h-${c.id}"><div class="wrap">` +
    `<div class="sec-head"><div><h2 id="h-${c.id}">${esc(c.title)}</h2><p>${esc(c.blurb)}</p></div>` +
    `<span class="sec-count">${list.length} ${list.length === 1 ? 'modelo' : 'modelos'}</span></div>` +
    `<div class="grid">${list.map(card).join('')}</div></div></section>`;
}).join('\n');

const tabs = [{ id: 'todos', label: 'Todos' }, ...D.categories].map((c, i) => {
  const n = c.id === 'todos' ? D.products.length : D.products.filter(p => p.cat === c.id).length;
  return `<button class="tab" type="button" data-cat="${c.id}" aria-pressed="${i === 0}">${esc(c.label)}<span>${n}</span></button>`;
}).join('');

const stores = D.stores.map(s =>
  `<div class="store">${icon('pin')}<div><h3>${esc(s.name)}</h3><p>${esc(s.street)}<br>${esc(s.area)}</p>` +
  `<a href="${esc(s.maps)}" target="_blank" rel="noopener">${icon('route')}Como chegar</a></div></div>`).join('');

const contacts =
  `<li><a href="${esc(zapGeneral)}" target="_blank" rel="noopener">${icon('zap', 'fill')}${esc(D.whatsappLabel)}</a></li>` +
  `<li><a href="https://www.instagram.com/${D.instagram}/" target="_blank" rel="noopener">${icon('ig')}@${esc(D.instagram)}</a></li>` +
  `<li><a href="mailto:${D.email}">${icon('mail')}${esc(D.email)}</a></li>`;

let out = tpl
  .replace(/<!--\n  MODELO do catálogo[\s\S]*?-->\n/, '')
  .replace('<!--TABS-->', tabs)
  .replace('<!--SECTIONS-->', sections)
  .replace('<!--STORES-->', stores)
  .replace('<!--CONTACTS-->', contacts)
  .replaceAll('{{ZAP_GERAL}}', esc(zapGeneral));

for (const marker of ['<!--TABS-->', '<!--SECTIONS-->', '<!--STORES-->', '<!--CONTACTS-->', '{{ZAP_GERAL}}']) {
  if (out.includes(marker)) throw new Error('Marcador não substituído: ' + marker);
}
// confere se toda foto citada existe
const missing = [...new Set([...out.matchAll(/assets\/img\/[a-z0-9-]+\.(?:avif|webp)/g)].map(m => m[0]))]
  .filter(f => !fs.existsSync(path.join(root, 'site', f)));
for (const p of D.products) for (const f of [720, 960, 1200].map(w => `assets/img/${p.id}-${w}.avif`).concat([`assets/img/${p.id}-1200.webp`]))
  if (!fs.existsSync(path.join(root, 'site', f))) missing.push(f);
if (missing.length) { console.error('Fotos faltando em site/:', missing.join(', ')); process.exit(1); }

fs.writeFileSync(path.join(root, 'site/index.html'), out);
console.log(`site/index.html gerado: ${D.products.length} modelos, ${(Buffer.byteLength(out) / 1024).toFixed(1)} KB`);
