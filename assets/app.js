(() => {
"use strict";
// ===== Configuração (a chave publicável é pública por desenho; os dados são protegidos pelo banco) =====
const SUPABASE_URL = "https://nmrxdymgxqlgrgeizgso.supabase.co";
const SUPABASE_KEY = "sb_publishable_oomuLRswW7UKZJQoE9Bu-g_ejRtVgZO";
const NS = "http://www.w3.org/2000/svg";
const $ = (s) => document.querySelector(s);

const norm = (s) => (s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

// ===== Mapa =====
const BR = { x: -7230, y: -560, w: 4140, h: 3980 };      // enquadramento do Brasil (unidades do mapa)
let vb = { ...BR }, cobertura = null, estados = [], muns = null, munLayer = null, labelLayer = null;
const svg = $("#mapa"), dica = $("#dica");
const gUF = document.createElementNS(NS, "g"), gMun = document.createElementNS(NS, "g"), gRot = document.createElementNS(NS, "g");
svg.append(gUF, gMun, gRot);

const MUN_ZOOM = 5;                                      // a partir daqui os municípios aparecem
const zoomAtual = () => BR.w / vb.w;
function aplicar() {
  // mantém a proporção do quadro
  const r = svg.clientWidth / svg.clientHeight || 1;
  let w = vb.w, h = vb.h;
  if (w / h > r) h = w / r; else w = h * r;
  svg.setAttribute("viewBox", `${vb.x - (w - vb.w) / 2} ${vb.y - (h - vb.h) / 2} ${w} ${h}`);
  const z = zoomAtual();
  gMun.style.display = z >= MUN_ZOOM && muns ? "" : "none";
  // com os municípios na tela, o contorno simplificado do estado sai (evita sobra de cor no mar)
  gUF.querySelectorAll("path.on").forEach((p) => { p.style.display = z >= MUN_ZOOM && muns ? "none" : ""; });
  gRot.style.display = z >= MUN_ZOOM && muns ? "" : "none";
  if (z >= MUN_ZOOM && !muns) carregarMunicipios();
  const fs = w / 62;                                     // tamanho do rótulo acompanha o zoom
  gRot.querySelectorAll("text").forEach((t) => t.setAttribute("font-size", fs));
  gRot.querySelectorAll("text").forEach((t) => t.setAttribute("stroke-width", fs / 8));
  dica.textContent = z >= MUN_ZOOM ? "Municípios do Espírito Santo" : "Toque no Espírito Santo ou use o zoom";
}
function irPara(b, pad = 1.15) {
  const r = svg.clientWidth / svg.clientHeight || 1;
  let w = (b[2] - b[0]) * pad, h = (b[3] - b[1]) * pad;
  if (w / h < r) w = h * r; else h = w / r;
  const cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2;
  animar({ x: cx - w / 2, y: cy - h / 2, w, h });
}
let anim = 0;
function animar(alvo) {
  cancelAnimationFrame(anim);
  const ini = { ...vb }, t0 = performance.now(), dur = matchMedia("(prefers-reduced-motion:reduce)").matches ? 0 : 450;
  const passo = (t) => {
    const k = dur ? Math.min(1, (t - t0) / dur) : 1, e = 1 - Math.pow(1 - k, 3);
    for (const c of ["x", "y", "w", "h"]) vb[c] = ini[c] + (alvo[c] - ini[c]) * e;
    aplicar();
    if (k < 1) anim = requestAnimationFrame(passo);
  };
  anim = requestAnimationFrame(passo);
}
function zoomEm(fator, px, py) {                         // px,py: 0..1 dentro do quadro
  const w = Math.min(BR.w, Math.max(BR.w / 60, vb.w / fator)), h = vb.h * (w / vb.w);
  vb = { x: vb.x + (vb.w - w) * px, y: vb.y + (vb.h - h) * py, w, h };
  aplicar();
}
const quadro = (e) => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };

// arrastar, pinça e roda do mouse
const dedos = new Map(); let ultimo = null, moveu = false;
svg.addEventListener("pointerdown", (e) => { svg.setPointerCapture(e.pointerId); dedos.set(e.pointerId, e); ultimo = e; moveu = false; cancelAnimationFrame(anim); });
svg.addEventListener("pointermove", (e) => {
  if (!dedos.has(e.pointerId)) return;
  const antes = [...dedos.values()]; dedos.set(e.pointerId, e);
  const r = svg.getBoundingClientRect();
  if (dedos.size === 1) {
    const dx = e.clientX - ultimo.clientX, dy = e.clientY - ultimo.clientY;
    if (Math.abs(dx) + Math.abs(dy) > 1) moveu = true;
    const k = svg.viewBox.baseVal.width / r.width;
    vb.x -= dx * k; vb.y -= dy * k; aplicar();
  } else if (dedos.size === 2) {
    const [a, b] = [...dedos.values()], d1 = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
    const o = antes.length === 2 ? antes : [a, b], d0 = Math.hypot(o[0].clientX - o[1].clientX, o[0].clientY - o[1].clientY) || d1;
    moveu = true; zoomEm(d1 / d0, ((a.clientX + b.clientX) / 2 - r.left) / r.width, ((a.clientY + b.clientY) / 2 - r.top) / r.height);
  }
  ultimo = e;
});
const soltar = (e) => { dedos.delete(e.pointerId); };
svg.addEventListener("pointerup", soltar); svg.addEventListener("pointercancel", soltar);
svg.addEventListener("wheel", (e) => { e.preventDefault(); const [px, py] = quadro(e); zoomEm(e.deltaY < 0 ? 1.25 : 0.8, px, py); }, { passive: false });
$("#z-mais").onclick = () => zoomEm(1.6, .5, .5);
$("#z-menos").onclick = () => zoomEm(1 / 1.6, .5, .5);
$("#z-br").onclick = () => animar({ ...BR });
svg.addEventListener("keydown", (e) => { if (e.key === "+" || e.key === "=") zoomEm(1.4, .5, .5); if (e.key === "-") zoomEm(1 / 1.4, .5, .5); });
addEventListener("resize", aplicar);

function desenharEstados() {
  for (const e of estados) {
    const p = document.createElementNS(NS, "path");
    const on = cobertura.estados.includes(e.sigla);
    p.setAttribute("d", e.d); p.setAttribute("class", "uf" + (on ? " on" : ""));
    const t = document.createElementNS(NS, "title"); t.textContent = e.nome + (on ? " · iLerta disponível" : " · em breve"); p.append(t);
    if (on) p.addEventListener("click", () => { if (!moveu) irPara(e.bbox, 1.3); });
    gUF.append(p);
  }
}
let carregando = null;
function carregarMunicipios() {
  if (!carregando) carregando = fetch("assets/es-municipios.json").then((r) => r.json()).then((d) => {
    muns = d.municipios; const on = new Set(cobertura.municipios[d.uf] || []);
    for (const m of muns) {
      const p = document.createElementNS(NS, "path");
      p.setAttribute("d", m.d); p.setAttribute("class", "mun" + (on.has(m.id) ? " on" : ""));
      const t = document.createElementNS(NS, "title"); t.textContent = m.nome + (on.has(m.id) ? " · iLerta disponível" : " · em breve"); p.append(t);
      gMun.append(p);
    }
    for (const m of muns.filter((x) => on.has(x.id))) {
      const t = document.createElementNS(NS, "text");
      t.setAttribute("x", (m.bbox[0] + m.bbox[2]) / 2); t.setAttribute("y", (m.bbox[1] + m.bbox[3]) / 2);
      t.setAttribute("text-anchor", "middle"); t.setAttribute("class", "rot"); t.textContent = m.nome; gRot.append(t);
    }
    aplicar();
  }).catch(() => { carregando = null; });
  return carregando;
}

// ===== Busca por cidade =====
const resp = $("#resposta"), campo = $("#cidade");
async function buscar(ev) {
  ev.preventDefault();
  const q = norm(campo.value); if (!q) return;
  await carregarMunicipios();
  const m = (muns || []).find((x) => norm(x.nome) === q);
  const on = new Set(cobertura.municipios.ES || []);
  resp.className = "resposta";
  if (m && on.has(m.id)) { resp.textContent = `Boa notícia: o iLerta já está disponível em ${m.nome}!`; resp.classList.add("ok"); irPara(m.bbox, 3); }
  else if (m) { resp.textContent = `${m.nome} ainda não tem lojas no iLerta, mas está no Espírito Santo, onde já atuamos. Em breve!`; resp.classList.add("nao"); irPara(m.bbox, 4); }
  else { resp.textContent = "Ainda não chegamos por aí. Hoje o iLerta atua em Serra e Vitória (ES)."; resp.classList.add("nao"); animar({ ...BR }); }
}
$("#busca").addEventListener("submit", buscar);

// ===== Logos dos parceiros (vêm do banco; o ERP controla quem aparece) =====
const logosEl = $("#logos"), mostradas = new Set();
async function carregarLogos() {
  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/rpc/site_partner_logos`, { method: "POST", headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json" }, body: "{}" });
    if (!r.ok) throw new Error(r.status);
    const lista = await r.json();
    const chaves = lista.map((x) => x.logo_path);
    if (!lista.length) { logosEl.innerHTML = '<p class="vazio">As primeiras lojas parceiras aparecem aqui assim que forem cadastradas.</p>'; mostradas.clear(); return; }
    if (chaves.join("|") === [...mostradas].join("|")) return;
    logosEl.replaceChildren(); mostradas.clear();
    for (const x of lista) {
      mostradas.add(x.logo_path);
      const d = document.createElement("div"); d.className = "l";
      const i = document.createElement("img");
      i.alt = x.name; i.title = x.name; i.loading = "lazy";
      i.src = `${SUPABASE_URL}/storage/v1/object/public/store-photos/${x.logo_path}`;
      i.onerror = () => d.remove();
      d.append(i); logosEl.append(d);
    }
  } catch (_) { if (!mostradas.size) logosEl.innerHTML = '<p class="vazio">As primeiras lojas parceiras aparecem aqui assim que forem cadastradas.</p>'; }
}

// ===== Início =====
Promise.all([fetch("cobertura.json").then((r) => r.json()), fetch("assets/brasil-estados.json").then((r) => r.json())]).then(([c, e]) => {
  cobertura = c; estados = e.estados; desenharEstados(); aplicar();
  const lista = $("#cidades");
  fetch("assets/es-municipios.json").then((r) => r.json()).then((d) => { for (const m of d.municipios) { const o = document.createElement("option"); o.value = m.nome; lista.append(o); } });
}).catch(() => { dica.textContent = "Não foi possível carregar o mapa."; });
carregarLogos(); setInterval(carregarLogos, 60000);
})();
