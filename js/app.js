{
"use strict";

/* ───────────── utilidades ───────────── */
const $app = document.getElementById("app");
const h = (tag, props, ...filhos) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k === "class") n.className = v;
    else if (k === "style") n.style.cssText = v;
    else if (k === "ic") n.innerHTML = v;              /* só constantes do próprio app */
    else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else if (k === "value") n.value = v;
    else n.setAttribute(k, v === true ? "" : v);
  }
  n.append(...filhos.flat(9).filter(f => f != null && f !== false));
  return n;
};
const troca = (n, ...f) => n.replaceChildren(...f.flat(9).filter(x => x != null && x !== false));
const svg = (d, extra = "") => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;
const IC = {
  volta: svg('<path d="M15 5l-7 7 7 7"/>'), vai: svg('<path d="M9 5l7 7-7 7"/>'),
  mapa: svg('<path d="M9 4L3 6.5v13.5l6-2.5 6 2.5 6-2.5V4l-6 2.500z"/><path d="M9 4v13.500M15 6.500V20"/>'),
  som: svg('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15.500 9a4.200 4.200 0 010 6M18.300 6.500a8 8 0 010 11"/>'),
  mic: svg('<rect x="8.500" y="3" width="7" height="11.500" rx="3.500"/><path d="M5 11.500a7 7 0 0014 0M12 18.500V21.500M9 21.500h6"/>'),
  pular: svg('<path d="M4 16c2-8 10-10 15-4"/><path d="M19.500 6.500V12H14"/><circle cx="5" cy="19.500" r="1"/>'),
  pausa: svg('<path d="M9 6v12M15 6v12"/>'), duvida: svg('<path d="M8.500 9a3.500 3.500 0 117 0c0 2.500-3.500 2.700-3.500 5.500"/><path d="M12 18.500v.1"/>'),
  ok: svg('<path d="M5 12.500l4.500 4.500L19 7.500"/>'), mais: svg('<path d="M12 5v14M5 12h14"/>'), menos: svg('<path d="M5 12h14"/>'),
  x: svg('<path d="M6 6l12 12M18 6L6 18"/>'), casa: svg('<path d="M4 11l8-7 8 7"/><path d="M6 9.500V20h12V9.500"/>'),
  cad: svg('<rect x="5" y="10.500" width="14" height="10" rx="3"/><path d="M8 10.500V8a4 4 0 018 0v2.500"/>'),
  estrela: `<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.600l2.800 6 6.500.8-4.800 4.500 1.300 6.500L12 17.200l-5.800 3.200 1.300-6.500L2.700 9.400l6.500-.8z" stroke="currentColor" stroke-width="1.400" stroke-linejoin="round"/></svg>`,
  bandeira: svg('<path d="M6 21V4"/><path d="M6 4.500h12l-3 4 3 4H6"/>'),
  borracha: svg('<path d="M8.500 19.500l-4-4a2 2 0 010-2.800l8-8a2 2 0 012.800 0l4.500 4.500a2 2 0 010 2.800l-7.500 7.500z"/><path d="M8.500 8.700l7 7M12 19.500h8"/>'),
  desfaz: svg('<path d="M8 5L4 9l4 4"/><path d="M4 9h10a5.500 5.500 0 010 11h-4"/>'),
  lixo: svg('<path d="M5 7h14M10 7V4.500h4V7M7 7l1 13h8l1-13"/>'),
  cheia: svg('<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/>'),
  copia: svg('<rect x="8.500" y="8.500" width="11.500" height="12" rx="2.500"/><path d="M15.500 5.500V5A2 2 0 0013.500 3H6a2 2 0 00-2 2v9a2 2 0 002 2"/>'),
  baixa: svg('<path d="M12 4v11M7.500 11l4.500 4.500 4.500-4.500M5 20h14"/>')
};
const ROSTO = b => `<svg viewBox="0 0 60 60" aria-hidden="true"><circle class="f" cx="30" cy="30" r="26.500" stroke-width="3" fill="#FFF6E6" stroke="currentColor"/><circle cx="21" cy="25" r="3.400" fill="#2B3035"/><circle cx="39" cy="25" r="3.400" fill="#2B3035"/><path d="${b}" fill="none" stroke="#2B3035" stroke-width="3.400" stroke-linecap="round"/></svg>`;
const ROSTOS = [ROSTO("M18.500 36c5 8.500 18 8.500 23 0"), ROSTO("M20 39.500h20"), ROSTO("M18.500 43c5-8 18-8 23 0")];
const NUNCA = `<svg viewBox="0 0 60 60" aria-hidden="true"><circle class="f" cx="30" cy="30" r="26.500" stroke-width="3" stroke-dasharray="6 6" fill="#FFF6E6" stroke="currentColor"/><path d="M23 24a7 7 0 1114 0c0 5-7 5.400-7 11" fill="none" stroke="#2B3035" stroke-width="3.400" stroke-linecap="round"/><circle cx="30" cy="43" r="2.300" fill="#2B3035"/></svg>`;
const img = (n, alt = "", o = {}) => h("img", { src: `img/${n}.webp`, alt, draggable: "false", ...o });
const TUDO = [CHEGADA, ...PARADAS, FINAL];
const parada = id => TUDO.find(p => p.id === id);
const clone = o => JSON.parse(JSON.stringify(o));
const dataBR = t => new Date(t).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric" });
const temTexto = v => typeof v === "string" && v.trim() !== "";

function toast(msg, ms = 2600) {
  document.querySelector(".torrada")?.remove();
  const t = h("div", { class: "torrada", role: "status" }, msg);
  document.body.append(t);
  setTimeout(() => t.remove(), ms);
}
function dialogo({ titulo, texto, botoes }) {
  const antes = document.activeElement;
  const fecha = () => { veu.remove(); removeEventListener("keydown", esc); antes?.focus?.(); };
  const esc = e => {
    if (e.key === "Escape") fecha();
    if (e.key === "Tab") {
      const bs = [...veu.querySelectorAll("button")], i = bs.indexOf(document.activeElement);
      e.preventDefault(); bs[(i + (e.shiftKey ? -1 : 1) + bs.length) % bs.length].focus();
    }
  };
  const veu = h("div", { class: "veu" }, h("div", { class: "dial entra", role: "dialog", "aria-modal": "true", "aria-label": titulo },
    h("h2", {}, titulo), texto && h("p", {}, texto),
    h("div", { class: "ac" }, botoes.map(b => h("button", { class: "bt " + (b.c || ""), onclick: () => { fecha(); b.f?.(); } }, b.t)))));
  document.body.append(veu); addEventListener("keydown", esc);
  veu.querySelector("button").focus();
}

/* ───────────── armazenamento ───────────── */
const LOCAL = "mapa-do-meu-mundo";
const guarda = {
  db: null, modo: "carregando", viagens: {}, desenhos: {}, erro: false, fila: {}, ouvintes: new Set(),
  avisa() { this.ouvintes.forEach(f => f()); },
  lerLocal() {
    try { const o = JSON.parse(localStorage.getItem(LOCAL) || "{}"); this.viagens = { ...(o.viagens || {}), ...this.viagens }; this.desenhos = { ...(o.desenhos || {}), ...this.desenhos }; this.modo = "local"; if (Object.keys(this.viagens).length) this.gravaLocal(); }
    catch { this.modo = "memoria"; }
    this.avisa();
  },
  gravaLocal() {
    try { localStorage.setItem(LOCAL, JSON.stringify({ viagens: this.viagens, desenhos: this.desenhos })); if (this.modo !== "db") this.modo = "local"; this.erro = false; }
    catch { this.modo = "memoria"; this.erro = true; }
    this.avisa();
  },
  async inicia() {
    if (!window.claude?.use && !window.BANCO) return this.lerLocal();
    const limite = setTimeout(() => { if (this.modo === "carregando") this.lerLocal(); }, 10000);
    try {
      const db = window.claude?.use ? await claude.use("db") : await BANCO();
      if (!db) { clearTimeout(limite); return this.lerLocal(); }
      db.collection("sessions").onSnapshot(s => {
        clearTimeout(limite);
        this.db = db;
        const pend = Object.keys(this.fila).filter(k => k.startsWith("sessions/")).map(k => k.slice(9));
        const novo = {};
        s.docs.forEach(d => { if (!pend.includes(d.id)) novo[d.id] = clone(d.data()); });
        pend.forEach(id => { if (this.viagens[id]) novo[id] = this.viagens[id]; });
        if (S && this.viagens[S.id] === S) novo[S.id] = S;          /* a viagem aberta aqui vale mais */
        const eraOutro = this.modo !== "db";
        const antigos = eraOutro ? { ...this.viagens } : {};
        this.modo = "db"; this.viagens = novo;
        for (const id in antigos) if (!novo[id]) { this.viagens[id] = antigos[id]; this.salva(antigos[id]); }
        if (eraOutro) Object.entries(this.desenhos).forEach(([k, d]) => { const [sid, q] = k.split("__"); if (antigos[sid]) this.salvaDesenho(sid, q, d); });
        this.avisa();
      }, () => { clearTimeout(limite); this.db = null; this.lerLocal(); });
    } catch { clearTimeout(limite); this.lerLocal(); }
  },
  /* uma gravação por vez em cada documento, sempre com a versão mais nova */
  poe(caminho, valor) {
    const f = this.fila[caminho] ||= { rodando: false };
    f.valor = valor; f.tem = true;
    if (!f.rodando) this.roda(caminho);
  },
  async roda(caminho) {
    const f = this.fila[caminho]; f.rodando = true;
    try {
      while (f.tem) {
        f.tem = false;
        const v = f.valor;
        if (v === null) await this.db.doc(caminho).delete(); else await this.db.doc(caminho).set(clone(v));
      }
      this.erro = false; delete this.fila[caminho];
    } catch (e) {
      f.rodando = false; f.tem = true; this.erro = true;
      setTimeout(() => { if (this.fila[caminho] === f && !f.rodando) this.roda(caminho); }, 6000);
    }
    this.avisa();
  },
  salva(s) { this.viagens[s.id] = s; if (this.modo === "db") this.poe("sessions/" + s.id, s); else if (this.modo !== "carregando") this.gravaLocal(); },
  salvaDesenho(sid, qid, d) {
    const id = sid + "__" + qid;
    this.desenhos[id] = d;
    if (this.modo === "db") this.poe("drawings/" + id, d ? { sid, q: qid, w: d.w, h: d.h, t: JSON.stringify(d.t) } : null);
    else if (this.modo !== "carregando") this.gravaLocal();
  },
  async carregaDesenhos(sid) {
    if (this.modo !== "db") return true;
    try {
      const s = await this.db.collection("drawings").where("sid", "==", sid).get();
      s.docs.forEach(d => { const v = d.data(); if (!this.fila["drawings/" + d.id]) this.desenhos[d.id] = { w: v.w, h: v.h, t: JSON.parse(v.t) }; });
      return true;
    } catch { return false; }
  },
  async apaga(s) {
    if (this.modo === "db") {
      await this.carregaDesenhos(s.id);
      Object.keys(this.desenhos).filter(k => k.startsWith(s.id + "__")).forEach(k => { this.poe("drawings/" + k, null); });
      this.poe("sessions/" + s.id, null);
    }
    Object.keys(this.desenhos).filter(k => k.startsWith(s.id + "__")).forEach(k => delete this.desenhos[k]);
    delete this.viagens[s.id];
    if (this.modo !== "db") this.gravaLocal(); else this.avisa();
  },
  onde() {
    return { carregando: "Abrindo as viagens…", db: window.claude?.use ? "Salvo na sua conta, neste app privado" : "Salvo só neste aparelho", local: "Salvo só neste aparelho", memoria: "Aqui as respostas somem ao fechar. Baixe o PDF antes de sair." }[this.modo];
  }
};

/* ───────────── viagem aberta ───────────── */
let S = null, relogio = 0, salvarT = 0;
const des = q => guarda.desenhos[S.id + "__" + q];
function mudou() { S.atualizado = Date.now(); clearTimeout(salvarT); salvarT = setTimeout(grava, 600); }
function grava() { clearTimeout(salvarT); salvarT = 0; if (S) guarda.salva(S); }
const resp = q => (S.a[q] ||= {});
function poe(q, v) { const r = resp(q); r.v = v; delete r.s; r.em = Date.now(); mudou(); }
const respondida = r => {
  if (!r?.v) return false;
  const cheio = v => v === true || typeof v === "number" || temTexto(v) || (Array.isArray(v) ? v.some(cheio) : v && typeof v === "object" && Object.values(v).some(cheio));
  return cheio(r.v);
};
addEventListener("visibilitychange", () => { if (document.hidden && salvarT) grava(); });
addEventListener("pagehide", () => { if (salvarT) grava(); });
setInterval(() => { if (S && relogio && !document.hidden) { S.segs += 10; mudou(); } }, 10000);

/* ───────────── voz ───────────── */
const voz = {
  tts: null, falando: false, vez: 0,
  async inicia() {
    try { this.tts = window.claude?.use ? await claude.use("tts") : null; this.tts?.onState(e => this.marca(e.state === "speaking")); } catch { this.tts = null; }
    document.querySelectorAll(".bvoz").forEach(b => { b.hidden = !this.pode(); });
  },
  pode() { return !!this.tts || (!window.claude && "speechSynthesis" in window); },
  /* vozes em português que o aparelho oferece; a escolha vale para todas as viagens */
  vozes() {
    if (this.tts || !this.pode()) return [];
    const vistos = new Set();
    return speechSynthesis.getVoices().filter(v => /^pt[-_]br/i.test(v.lang)).map(v => {
      const n = v.name.replace(/\s*\(.*$/, "").replace(/^(Microsoft|Google)\s+/i, "").replace(/\s+(Online|-).*$/i, "").trim();
      const tipo = /^(eddy|reed|rocko|grandpa|felipe|daniel|ant[oô]nio|donato|f[aá]bio|humberto|j[uú]lio|nicolau|val[eé]rio)/i.test(n) ? "homem" : /^(luciana|fernanda|flo|sandy|shelley|grandma|maria|helo[ií]sa|francisca|thalita|portugu[eê]s do brasil)/i.test(n) ? "mulher" : "";
      return { v, tipo, nome: { Grandpa: "Vovô", Grandma: "Vovó" }[n] || n };
    }).filter(x => !vistos.has(x.v.voiceURI) && vistos.add(x.v.voiceURI)).sort((a, b) => (b.tipo === "homem") - (a.tipo === "homem"));
  },
  escolhida() { try { return localStorage.getItem("mapa-voz"); } catch { return this.uri; } },
  escolhe(uri) { this.uri = uri; try { localStorage.setItem("mapa-voz", uri); } catch {} },
  marca(v) { this.falando = v; document.querySelectorAll(".bvoz").forEach(b => b.classList.toggle("falando", v)); },
  fala(t) {
    if (!t) return;
    if (ouvido.ativo) { const v = this.vez; ouvido.para().then(() => { if (v === this.vez) this.fala(t); }); return; }
    if (this.tts) this.tts.speak(t.slice(0, 1900), { language: "pt-BR", rate: .92 }).catch(e => { this.marca(false); if (e?.code === "not_granted") { this.tts = null; document.querySelectorAll(".bvoz").forEach(b => { b.hidden = true; }); } });
    else if (this.pode()) { const u = new SpeechSynthesisUtterance(t); u.lang = "pt-BR"; u.rate = .92; u.voice = this.vozes().find(x => x.v.voiceURI === this.escolhida())?.v || null; u.onend = () => this.marca(false); speechSynthesis.cancel(); speechSynthesis.speak(u); this.marca(true); }
  },
  cala() { this.vez++; if (!this.falando) return; try { this.tts ? this.tts.stop() : speechSynthesis.cancel(); } catch {} this.marca(false); }
};

/* ───────────── microfone: a fala vira texto ─────────────
   ditado  = transcrição do Claude (Chrome, Edge e app do computador)
   fala    = transcrição do próprio navegador (Safari)
   teclado = abre o campo para usar o microfone do teclado do aparelho
   O som não é guardado, só o texto. */
/* instalado no computador: usa o Lino como ícone do app */
const noComputador = (async () => {
  try {
    const pc = window.claude?.use ? await claude.use("desktop") : null;
    if (!pc?.app) return null;
    const i = new Image(); i.src = "img/icone.png"; await i.decode();
    const c = h("canvas", { width: 256, height: 256 }); c.getContext("2d").drawImage(i, 0, 0, 256, 256);
    await pc.app.dock.setIcon(c.toDataURL("image/png")).catch(() => {});
    return await pc.os.platform();
  } catch { return null; }
})();
const VOLTA = "mapa-do-meu-mundo-volta";
const ouvido = {
  modo: "teclado", d: null, SR: window.SpeechRecognition || window.webkitSpeechRecognition,
  ativo: false, ouvindo: false, alvo: null, prox: null, rec: null, lugar: null, fins: [],
  async inicia() {
    if (!window.claude?.use) { if (this.SR) this.modo = "fala"; return; }
    try { this.d = await claude.use("dictation"); } catch { this.d = null; }
    if (this.d) {
      this.modo = "ditado";
      this.d.onPartial(e => this.alvo?.parcial(e.text)); this.d.onFinal(e => this.alvo?.final(e.text)); this.d.onState(e => this.estado(e));
      return;
    }
    if (this.pc = await noComputador) return;                    /* no app instalado, vale o ditado do computador */
    let st; try { const p = await claude.use("permissions"); st = await p?.state?.("speech"); } catch {}
    if (this.SR && st !== "unavailable") this.modo = "fala";
  },
  /* sempre chamado direto do toque no botão */
  toca(c) {
    voz.cala();
    if (this.ativo && (this.prox || this.alvo) === c) return this.para();
    if (this.modo === "ditado") {
      if (this.ativo) { this.prox = c; this.d.stop().catch(() => {}); } else this.alvo = c;
      this.ativo = true; c.pinta("abrindo");
      this.d.start({ language: "pt-BR" }).catch(e => { if (this.prox === c) this.prox = null; c.pinta(""); if (!this.d.active()) this.solta(); this.falha(e?.code); });
    } else if (this.modo === "fala") this.navegador(c);
    else this.teclado(c);
  },
  estado({ state, reason }) {
    if (this.prox && (state === "starting" || state === "listening")) { this.alvo?.pinta(""); this.alvo = this.prox; this.prox = null; }
    if (state === "idle") {
      this.alvo?.pinta(""); const vinha = this.ouvindo; this.ouvindo = false;
      if (!this.prox) this.solta();
      if (vinha) this.falha(reason);
    } else { this.ativo = true; this.ouvindo ||= state === "listening"; this.alvo?.pinta(state === "listening" ? "ouvindo" : state === "finishing" ? "fim" : "abrindo"); }
  },
  navegador(c) {
    this.rec?.stop();
    const rec = this.rec = new this.SR(); let erro = "", solto = ""; const prontos = new Set();
    const espera = setTimeout(() => { erro = "service-not-allowed"; const f = rec.onend; rec.onend = null; try { rec.abort(); } catch {} f?.(); }, 6000);
    rec.lang = "pt-BR"; rec.continuous = true; rec.interimResults = true;
    this.alvo = c; this.ativo = true; c.pinta("abrindo");
    if (S) grava();
    if (this.lugar) try { sessionStorage.setItem(VOLTA, JSON.stringify({ t: Date.now(), ...this.lugar })); } catch {}
    rec.onstart = () => { clearTimeout(espera); c.pinta("ouvindo"); try { sessionStorage.removeItem(VOLTA); } catch {} };
    rec.onresult = e => { let p = ""; for (let i = e.resultIndex; i < e.results.length; i++) { const x = e.results[i]; if (!x.isFinal) p += x[0].transcript; else if (!prontos.has(i)) { prontos.add(i); c.final(x[0].transcript); } } solto = p; c.parcial(p); };
    rec.onerror = e => { clearTimeout(espera); erro = e.error; };
    rec.onend = () => { clearTimeout(espera); if (solto) { c.final(solto); solto = ""; } c.pinta(""); if (this.rec === rec) { this.rec = null; this.solta(); } if (erro) this.falha(erro); };
    try { rec.start(); } catch { rec.onend(); this.falha("erro"); }
  },
  teclado(c) {
    c.e.focus();
    if (this.pc) return toast(this.pc === "win32" ? "Aperte Windows + H e fale" : "Ligue o ditado do Mac e fale", 5000);
    toast(matchMedia("(any-pointer:coarse)").matches ? "Toque no microfone do teclado e fale" : "O microfone não funciona neste navegador. Abra no Chrome.", 5000);
  },
  falha(cod) {
    if (["not_granted", "unavailable", "no_gesture", "not-allowed", "service-not-allowed", "audio-capture", "language-not-supported"].includes(cod)) {
      this.modo = "teclado";
      toast(matchMedia("(any-pointer:coarse)").matches ? "Toque no campo e use o microfone do teclado" : "O microfone não abriu. Confira a permissão ou escreva a resposta.", 5000);
    } else if (cod === "no-speech") toast("Não ouvi nada. Tente de novo.");
    else if (cod && !["stopped", "viewer_stopped", "hidden", "dismissed", "aborted", "time_limit"].includes(cod)) toast("Não consegui ouvir agora. Tente de novo.");
  },
  solta() { this.ativo = false; this.fins.splice(0).forEach(f => f()); },
  /* para de ouvir e espera as últimas palavras */
  para() {
    if (!this.ativo) return Promise.resolve();
    const fim = new Promise(ok => { this.fins.push(ok); setTimeout(ok, 4000); });
    try { this.modo === "ditado" ? this.d.stop().catch(() => {}) : this.rec?.stop(); } catch {}
    return fim;
  }
};
/* junta o botão de falar a um campo de texto */
function falavel(e, longo) {
  const dono = S, rot = h("span", {}, "Falar"), prev = h("p", { class: "parcial", hidden: true });
  const b = h("button", { class: "mic " + (longo ? "fale" : "red"), type: "button", "aria-label": longo ? null : "Falar", onclick: () => ouvido.toca(c) }, h("span", { class: "mi", ic: IC.mic }), longo && rot);
  const c = {
    e,
    parcial(t) { prev.textContent = t ? t.trim() + "…" : ""; prev.hidden = !t; },
    final(t) {
      t = t.trim(); if (!t) return;
      const antes = e.value.trimEnd(), agora = S;
      e.value = antes ? antes + " " + t : t;
      S = dono; try { e.dispatchEvent(new Event("input")); if (agora !== dono && dono) grava(); } finally { S = agora; }
    },
    pinta(st) {
      const on = st === "ouvindo"; b.classList.toggle("on", on); b.classList.toggle("indo", st === "abrindo" || st === "fim");
      rot.textContent = on ? "Ouvindo… toque para parar" : st === "abrindo" ? "Abrindo…" : st === "fim" ? "Escrevendo…" : "Falar";
      if (!longo) b.setAttribute("aria-label", on ? "Parar de ouvir" : "Falar");
      if (!st) this.parcial("");
    }
  };
  return h("div", { class: "cx" + (longo ? " cxl" : "") }, e, b, prev);
}

/* ───────────── segurar para abrir ───────────── */
function segurar(texto, classe, acao, rotulo) {
  let t = 0;
  const b = h("button", { class: classe + " segura", "aria-label": rotulo || texto + ". Segure para abrir", oncontextmenu: e => e.preventDefault() });
  const liga = () => { if (t) return; b.classList.add("segurando"); t = setTimeout(() => { t = 0; b.classList.remove("segurando"); acao(); }, 1400); };
  const solta = () => { if (t) { clearTimeout(t); t = 0; b.classList.remove("segurando"); toast("Segure o botão para abrir"); } };
  b.addEventListener("pointerdown", liga);
  ["pointerup", "pointerleave", "pointercancel"].forEach(e => b.addEventListener(e, solta));
  b.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && !e.repeat) { e.preventDefault(); liga(); } });
  b.addEventListener("keyup", e => { if (e.key === "Enter" || e.key === " ") solta(); });
  b.addEventListener("blur", solta);
  b.append(...(typeof texto === "string" ? [h("span", { ic: IC.cad }), texto] : [texto]));
  return b;
}
const marca = () => h("div", { class: "marca" }, img("logo", ""), h("div", {}, h("b", {}, "Mayron Simões"), h("span", {}, "PSICÓLOGO | CRP 16/7824")));

/* ───────────── telas ───────────── */
let telaAtual = null;
function mostra(no, { cor = "#02596C", foco } = {}) {
  voz.cala(); ouvido.para(); ouvido.lugar = null;
  document.documentElement.style.setProperty("--acc", cor);
  $app.replaceChildren(no);
  scrollTo(0, 0);
  if (foco) { const f = $app.querySelector(foco); if (f) { f.tabIndex = -1; f.focus({ preventScroll: true }); } }
}

let atualizar = false;
function telaInicio() {
  if (atualizar) return location.reload();
  telaAtual = "inicio"; relogio = 0;
  const cont = h("div", { class: "acoes" }), nota = h("span", { class: "salvo" });
  const pinta = () => {
    const ab = Object.values(guarda.viagens).filter(v => !v.fim).sort((a, b) => b.atualizado - a.atualizado)[0];
    troca(cont,
     
      h("button", { class: "bt principal", onclick: () => telaPreparar() }, "Começar uma viagem"),
      ab && h("button", { class: "bt claro principal", onclick: () => abre(ab) }, "Continuar com ", ab.ini || "a criança"));
    nota.textContent = guarda.onde();
  };
  pinta(); escuta(pinta);
  mostra(h("div", { class: "inicio" },
    h("header", {}, marca()),
    h("main", { class: "capa entra" },
      h("div", {}, h("h1", {}, "O Mapa do Meu Mundo"),
        h("p", { class: "sub" }, "Uma viagem com o Lino para descobrir do que eu gosto, com quem eu vivo e o que eu sinto."), cont),
      img("mundo", "Lino, o lobo-guará, em cima de um mundo com casa, escola, praia e arco-íris", { class: "mundo" })),
    h("footer", {}, nota, segurar("Área do Tio Mayron", "bt nu peq", () => telaAdulto())),
    h("div", { class: "faixa" })));
}
let escutaAtual = null;
function escuta(f) { if (escutaAtual) guarda.ouvintes.delete(escutaAtual); escutaAtual = f; if (f) guarda.ouvintes.add(f); }

async function abre(s) {
  escuta(null); S = s;
  if (guarda.modo === "db") { const ok = await guarda.carregaDesenhos(s.id); if (!ok) toast("Não consegui abrir os desenhos agora"); }
  S.feitos.includes("chegada") ? telaMapa() : telaParada("chegada");
}

function telaPreparar(volta) {
  escuta(null); telaAtual = "preparar";
  const n = volta || { ini: "", idade: 7, cuid: ["mamae", "papai"], paradas: [...ROTAS.completa.ids], voz: true };
  const idade = h("output", { "aria-live": "polite" });
  const caras = h("p", { class: "dica", style: "margin:14px 0 0" });
  const pIdade = d => { n.idade = Math.min(14, Math.max(4, n.idade + d)); idade.textContent = n.idade + " anos"; caras.textContent = n.idade < 8 ? "Com essa idade, o app mostra duas carinhas." : "Com essa idade, o app mostra três carinhas."; };
  pIdade(0);
  const rotas = h("div", { class: "rotas" }), chips = h("div", { class: "bolhas menores" });
  const igual = ids => ids.length === n.paradas.length && ids.every(i => n.paradas.includes(i));
  const pintaP = () => {
    rotas.replaceChildren(...Object.values(ROTAS).map(r => h("button", { class: "rota", "aria-pressed": String(igual(r.ids)), onclick: () => { n.paradas = [...r.ids]; pintaP(); } }, h("b", {}, r.nome), h("small", {}, r.d))));
    chips.replaceChildren(...PARADAS.map(p => h("button", { class: "bolha", "aria-pressed": String(n.paradas.includes(p.id)), onclick: () => { n.paradas = n.paradas.includes(p.id) ? n.paradas.filter(i => i !== p.id) : [...n.paradas, p.id]; pintaP(); } }, p.nome)));
    ir.disabled = !n.paradas.length;
  };
  const cuid = h("div", { class: "bolhas menores" }, Object.entries(CUIDADORES).map(([k, c]) => h("button", { class: "bolha", "aria-pressed": String(n.cuid.includes(k)), onclick: e => { n.cuid = n.cuid.includes(k) ? n.cuid.filter(i => i !== k) : [...n.cuid, k]; e.currentTarget.setAttribute("aria-pressed", String(n.cuid.includes(k))); } }, c.nome)));
  const chave = h("button", { class: "liga", role: "switch", "aria-checked": String(n.voz), onclick: () => { n.voz = !n.voz; chave.setAttribute("aria-checked", String(n.voz)); } }, h("i"), "Ler as perguntas em voz alta");
  const ir = h("button", { class: "bt", style: "min-height:62px;font-size:20px;padding-inline:36px", onclick: () => {
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    const ordem = PARADAS.filter(p => n.paradas.includes(p.id)).map(p => p.id);
    S = { id, ini: n.ini.trim(), idade: n.idade, caras: n.idade < 8 ? 2 : 3, cuid: Object.keys(CUIDADORES).filter(k => n.cuid.includes(k)), paradas: ordem, voz: n.voz, criado: Date.now(), atualizado: Date.now(), segs: 0, a: {}, feitos: [], pausas: [], notas: {}, fim: false };
    grava(); telaParada("chegada");
  } }, "Entregar para a criança", h("span", { ic: IC.vai }));
  const quem = h("div", { style: "margin-top:16px" });
  const pintaV = () => {
    const l = voz.vozes(), atual = voz.escolhida() || l.find(x => x.v.default)?.v.voiceURI;
    quem.hidden = l.length < 2;
    quem.replaceChildren(h("div", { class: "campo" }, h("span", {}, "Quem lê as perguntas")), h("p", { class: "dica" }, "Toque para ouvir. O app usa a última que você tocar."),
      h("div", { class: "bolhas menores" }, l.map(x => h("button", { class: "bolha", "aria-pressed": String(x.v.voiceURI === atual), onclick: () => { voz.escolhe(x.v.voiceURI); pintaV(); voz.fala("Oi! Eu sou o Lino. Vamos viajar pelo seu mundo?"); } }, x.nome, x.tipo && h("small", {}, x.tipo)))));
  };
  pintaV();
  if ("speechSynthesis" in window) speechSynthesis.onvoiceschanged = () => { if (quem.isConnected) pintaV(); };
  pintaP();
  mostra(h("div", { class: "pag entra" },
    h("div", { class: "topo" }, h("button", { class: "ib", "aria-label": "Voltar ao início", ic: IC.volta, onclick: telaInicio }), h("h1", {}, "Preparar a viagem")),
    h("div", { class: "dupla" },
      h("section", { class: "bloco" }, h("h2", {}, "Quem vai viajar"), h("p", { class: "dica" }, "Use iniciais ou um código, não o nome completo."),
        h("label", { class: "campo" }, h("span", {}, "Iniciais ou código"), h("input", { maxlength: 24, autocomplete: "off", value: n.ini, oninput: e => { n.ini = e.target.value; } }))),
      h("section", { class: "bloco" }, h("h2", {}, "Idade"), h("p", { class: "dica" }, "Define quantas carinhas aparecem nas perguntas."),
        h("div", { class: "passo" }, h("button", { "aria-label": "Diminuir idade", ic: IC.menos, onclick: () => pIdade(-1) }), idade, h("button", { "aria-label": "Aumentar idade", ic: IC.mais, onclick: () => pIdade(1) })), caras)),
    h("section", { class: "bloco" }, h("h2", {}, "Roteiro"), h("p", { class: "dica" }, "Escolha um roteiro pronto e ligue ou desligue as paradas que quiser."), rotas, chips),
    h("section", { class: "bloco" }, h("h2", {}, "Quem cuida desta criança"), h("p", { class: "dica" }, "Só quem estiver marcado aparece nas perguntas da família."), cuid),
    h("section", { class: "bloco" }, h("h2", {}, "Voz"), h("p", { class: "dica" }, "A criança pode responder falando. Teste aqui antes de entregar o aparelho: na primeira vez pode aparecer um pedido de permissão."),
      campoTexto("Teste do microfone", "", () => {}), h("div", { id: "bvoz", style: "margin-top:18px" }, chave, quem)),
    ir), { foco: "h1" });
  if (!voz.pode()) { n.voz = true; $app.querySelector("#bvoz").hidden = true; }
  ouvido.lugar = { n };
}

/* mapa */
function telaMapa(chegou) {
  telaAtual = "mapa"; relogio = 1; escuta(null);
  const lista = PARADAS.filter(p => S.paradas.includes(p.id));
  const falta = lista.filter(p => !S.feitos.includes(p.id)), prox = falta[0];
  const nome = temTexto(S.a.nome?.v?.apelido) ? S.a.nome.v.apelido : S.a.nome?.v?.nome;
  const fala = prox ? (S.feitos.length > 1 ? "Para onde vamos agora?" : "Este é o mapa do seu mundo. Escolha uma parada!") : "Você passou por todas as paradas! Vamos até a bandeira?";
  const terminar = () => prox
    ? dialogo({ titulo: "Quer terminar a viagem?", texto: "Ainda tem parada para visitar. Você pode terminar agora ou continuar em outro dia.", botoes: [{ t: "Continuar no mapa" }, { t: "Terminar agora", c: "claro", f: () => telaParada("final") }] })
    : telaParada("final");
  const pino = (p, i) => {
    const feito = S.feitos.includes(p.id), e = p === prox;
    return h("button", { class: `pino${feito ? " feito" : ""}${e ? " proximo" : ""}`, style: `left:${p.x}%;top:${p.y}%;--acc:${p.cor}`, "aria-label": `Parada ${p.n}: ${p.nome}${feito ? ", já visitada" : e ? ", próxima" : ""}`, onclick: () => telaParada(p.id) },
      e && img("e_feliz"), h("span", { class: "n", ic: feito ? IC.estrela : undefined }, feito ? null : String(p.n)), h("span", { class: "r" }, p.nome));
  };
  mostra(h("div", { class: "mapa" },
    h("div", { class: "mtopo" },
      segurar(h("span", { ic: IC.casa }), "ib", () => { grava(); S = null; telaInicio(); }, "Voltar ao início. Segure para abrir"),
      h("div", { class: "placar", role: "status" }, h("span", { ic: IC.estrela }), `${lista.length - falta.length} de ${lista.length}`),
      botaoVoz(fala)),
    h("div", { class: "colunas" },
      h("div", { class: "lado" }, img("lino"), h("h1", {}, nome ? `O mapa de ${nome}` : "O mapa do meu mundo"), h("p", {}, fala),
        prox ? h("button", { class: "bt", onclick: () => telaParada(prox.id) }, "Ir para a parada ", String(prox.n)) : h("button", { class: "bt", onclick: () => telaParada("final") }, "Ir até a bandeira")),
      h("main", { class: "folha" }, img("mapa", "Ilha com um caminho que passa por casa, piquenique, parquinho, escola, praia, lago, barraca e castelo até uma bandeira no topo"),
        lista.map(pino),
        h("button", { class: `pino fim${prox ? "" : " proximo"}`, style: "left:57.500%;top:6%", "aria-label": "Terminar a viagem", onclick: terminar }, !prox && img("e_orgulho"), h("span", { class: "n", ic: IC.bandeira }), h("span", { class: "r" }, "Chegada"))))));
  const alvo = $app.querySelector(".pino.proximo");
  const suave = !matchMedia("(prefers-reduced-motion:reduce)").matches;
  requestAnimationFrame(() => alvo?.scrollIntoView({ block: "center", behavior: suave && chegou ? "smooth" : "auto" }));
  if (S.voz && chegou) voz.fala(fala);
}
function botaoVoz(texto) {
  return h("button", { class: "ib bvoz", "aria-label": "Ouvir", ic: IC.som, hidden: !voz.pode(), onclick: () => voz.falando ? voz.cala() : voz.fala(typeof texto === "function" ? texto() : texto) });
}

/* parada */
function telaParada(id, passo = 0) {
  const p = parada(id);
  telaAtual = "parada"; relogio = 1; escuta(null);
  const qs = p.qs.filter(q => q.tipo !== "cuidadores" || S.cuid.length);
  const total = qs.length;
  if (passo === 0) return abertura(p);
  if (passo > total) return conclui(p);
  const q = qs[passo - 1];
  const vai = () => { limpa?.(); telaParada(id, passo + 1); };
  const volta = () => { limpa?.(); telaParada(id, passo - 1); };
  let limpa = null;
  const w = PERGUNTAS[q.tipo](q, { p, vai, aoSair: f => { limpa = f; } });
  const marcaCartao = (s, msg) => { const r = resp(q.id); if (!respondida(r)) { r.s = s; delete r.v; mudou(); } toast(msg); vai(); };
  const cartoes = p.id !== "final" && !["combinados", "cartoes"].includes(q.tipo);
  const lido = [q.q, q.d].filter(Boolean).join(". ");
  mostra(h("div", { class: "palco q-tela" },
    h("header", { class: "ptopo" },
      p.id === "chegada" ? h("span", { style: "width:48px" }) : h("button", { class: "ib", "aria-label": "Voltar ao mapa", ic: IC.mapa, onclick: () => { limpa?.(); telaMapa(); } }),
      h("div", { class: "meio" }, h("b", {}, p.nome), h("div", { class: "pontos", role: "img", "aria-label": `Pergunta ${passo} de ${total}` }, qs.map((_, i) => h("i", { class: i + 1 === passo ? "aqui" : i + 1 < passo ? "ok" : "" })))),
      botaoVoz(lido)),
    h("div", { class: "rolo" }, h("div", { class: `quadro${w.largo ? " largo" : ""}${w.cena ? " temrosto" : ""} entra` },
      h("div", { class: "cena" }, w.cena || img(p.img)),
      h("main", { class: "perg" }, h("h2", {}, q.q), q.d && h("p", { class: "d" }, q.d), h("div", { class: "corpo-p" }, w.no)))),
    h("footer", { class: "barra" },
      cartoes ? h("div", { class: "magicos" },
        h("button", { class: "magico", style: "--c:#472F63", onclick: () => marcaCartao("pulou", "Tudo bem pular!") }, h("span", { ic: IC.pular }), "Pular"),
        h("button", { class: "magico", style: "--c:#143C69", onclick: () => telaPausa(p, passo) }, h("span", { ic: IC.pausa }), "Pausa"),
        h("button", { class: "magico", style: "--c:#02596C", onclick: () => marcaCartao("naosei", "Tudo bem não saber!") }, h("span", { ic: IC.duvida }), "Não sei")) : h("span"),
      h("div", { class: "nav" },
        h("button", { class: "bt claro", "aria-label": "Voltar", style: "padding-inline:18px", onclick: volta }, h("span", { ic: IC.volta })),
        h("button", { class: "bt", onclick: vai }, passo === total ? "Terminar" : "Próxima", h("span", { ic: IC.vai }))))), { cor: p.cor, foco: "h2" });
  w.pronto?.(); ouvido.lugar = { id: S.id, parada: id, passo };
  if (S.voz) voz.fala(lido);
}
function abertura(p) {
  const comeca = () => telaParada(p.id, 1);
  mostra(h("div", { class: "palco" },
    h("header", { class: "ptopo" }, p.id === "chegada" ? h("span", { style: "width:48px" }) : h("button", { class: "ib", "aria-label": "Voltar ao mapa", ic: IC.mapa, onclick: () => telaMapa() }), h("div", { class: "meio" }), botaoVoz(p.intro)),
    h("div", { class: "rolo" }, h("div", { class: "quadro entra" },
      h("div", { class: "cena" }, img(p.img)),
      h("main", { class: "fala" }, p.n > 0 && p.n < 14 && h("span", { class: "pilula" }, `Parada ${p.n}`), h("h2", { style: "font-size:clamp(30px,4vw,46px)" }, p.id === "chegada" ? "Oi! Vamos viajar?" : p.nome), h("p", {}, p.intro),
        h("button", { class: "bt", style: "min-height:62px;font-size:20px;padding-inline:36px", onclick: comeca }, "Vamos lá!", h("span", { ic: IC.vai }))))),
    h("span")), { cor: p.cor, foco: "h2" });
  if (S.voz) voz.fala(p.intro);
}
function conclui(p) {
  if (!S.feitos.includes(p.id)) S.feitos.push(p.id);
  if (p.id === "final") { S.fim = true; grava(); return telaFinal(); }
  grava();
  if (p.id === "chegada") return telaMapa(true);
  const lista = PARADAS.filter(x => S.paradas.includes(x.id)), falta = lista.filter(x => !S.feitos.includes(x.id));
  const msg = falta.length ? (falta.length === 1 ? "Falta só uma parada." : `Ainda tem ${falta.length} paradas no mapa.`) : "Você visitou todas as paradas!";
  mostra(h("div", { class: "fimtela" }, h("main", { class: "carimbo" },
    h("div", { class: "selo" }, h("div", {}, img(p.img))), h("h2", {}, "Carimbo no mapa!"), h("p", {}, `${p.nome}. ${msg}`),
    h("button", { class: "bt", style: "margin-top:20px;min-height:62px;font-size:20px;padding-inline:36px", onclick: () => telaMapa(true) }, "Voltar ao mapa"))), { cor: p.cor, foco: "h2" });
  if (S.voz) voz.fala("Carimbo no mapa! " + msg);
}
function telaPausa(p, passo) {
  voz.cala(); ouvido.para(); document.querySelector(".torrada")?.remove();
  S.pausas.push({ p: p.nome, em: Date.now() }); mudou();
  const antes = document.activeElement, r = h("p", { class: "resp", "aria-live": "off" }, "Puxe o ar…");
  let dentro = true;
  const t = setInterval(() => { dentro = !dentro; r.textContent = dentro ? "Puxe o ar…" : "Solte devagar…"; }, 4500);
  const fecha = () => { clearInterval(t); relogio = 1; no.remove(); };
  relogio = 0;
  const no = h("div", { class: "pausa", role: "dialog", "aria-modal": "true", "aria-label": "Pausa" },
    h("h2", {}, "Hora da pausa"), h("div", { class: "sopro" }, img("k_respirar")), r,
    h("button", { class: "bt", style: "min-height:60px;padding-inline:36px;font-size:19px", onclick: () => { fecha(); antes?.focus?.(); } }, "Quero voltar"),
    h("button", { class: "bt nu", onclick: () => { fecha(); grava(); S = null; telaInicio(); toast("Tudo salvo. Até a próxima!"); } }, "Quero parar por hoje"));
  document.body.append(no); no.querySelector("button").focus();
}

/* final */
const nomeCert = () => temTexto(S.a.nome?.v?.nome) ? S.a.nome.v.nome : S.ini || "Você";
function telaFinal() {
  telaAtual = "final"; relogio = 0;
  const n = PARADAS.filter(p => S.feitos.includes(p.id)).length;
  const bPdf = h("button", { class: "bt", onclick: () => baixa(bPdf, () => pdfCertificado(S), "Certificado - Mapa do Meu Mundo.pdf") }, h("span", { ic: IC.baixa }), "Baixar o certificado");
  const no = h("div", { class: "fimtela" }, h("div", { class: "entra" },
    h("main", { class: "cert" }, img("festa", "Lino pulando com uma medalha"),
      h("div", {}, h("h1", {}, "Certificado de Explorador do Meu Mundo"), h("p", { class: "quem" }, nomeCert()),
        h("p", {}, `mostrou o mapa do seu mundo com muita coragem! ${n === 1 ? "Visitou 1 parada" : `Visitou ${n} paradas`} em ${dataBR(S.atualizado)}.`),
        h("p", { class: "assin" }, "Mayron Simões · Psicólogo CRP 16/7824"))),
    h("div", { class: "fimacoes" }, bPdf, h("button", { class: "bt claro", onclick: () => telaMapa() }, "Ver o mapa"), segurar("Área do Tio Mayron", "bt nu", () => { const s = S; S = null; telaRelatorio(s); }))));
  mostra(no, { foco: "h1" });
  podeBaixar().then(ok => { bPdf.hidden = !ok; });
  if (!matchMedia("(prefers-reduced-motion:reduce)").matches)
    for (let i = 0; i < 70; i++) { const c = h("i", { class: "conf", style: `left:${Math.random() * 100}%;background:${["#EE6732", "#F7AF2B", "#02596C", "#C92F61", "#78BFC0", "#B895C2"][i % 6]};animation-duration:${2.6 + Math.random() * 2.6}s;animation-delay:${Math.random() * 1.2}s` }); c.onanimationend = () => c.remove(); no.append(c); }
  if (S.voz) voz.fala("Viagem completa! Parabéns, você mostrou o mapa do seu mundo com muita coragem!");
}

/* ───────────── perguntas ───────────── */
const comQuem = () => [...S.cuid.map(k => CUIDADORES[k].nome.toLowerCase()), "irmãos", "primos", "amigos", ...(S.cuid.some(k => k.startsWith("vovo")) ? [] : ["avós"]), "sozinho ou sozinha"];
function campoTexto(l, v, muda, longo, rotuloOculto) {
  const e = h(longo ? "textarea" : "input", { class: "ent", autocomplete: "off", "aria-label": l ? null : rotuloOculto || "Resposta", maxlength: 1500, oninput: ev => { muda(ev.target.value); cresce(); } });
  e.value = v || "";
  const cresce = () => { if (longo) { e.style.height = "auto"; e.style.height = Math.max(108, e.scrollHeight + 4) + "px"; } };
  if (longo) requestAnimationFrame(cresce);
  const cx = falavel(e, longo);
  if (!l) return cx;
  e.id = "c" + ++campoTexto.n;
  return h("div", { class: "campo" }, h("label", { for: e.id }, l), cx);
}
campoTexto.n = 0;
function campoEscolha(pt, v, poeV) {
  const ops = pt.op === COM_QUEM ? comQuem() : pt.op;
  let atual = pt.varios ? [...(v[pt.k] || [])] : v[pt.k];
  const bs = ops.map(o => h("button", { class: "bolha", "aria-pressed": String(pt.varios ? atual.includes(o) : atual === o), onclick: () => {
    if (pt.varios) atual = atual.includes(o) ? atual.filter(x => x !== o) : [...atual, o]; else atual = atual === o ? undefined : o;
    bs.forEach((b, i) => b.setAttribute("aria-pressed", String(pt.varios ? atual.includes(ops[i]) : atual === ops[i])));
    poeV(pt.k, atual);
  } }, o));
  return h("div", { role: "group", "aria-label": pt.l || "Opções" }, pt.l && h("div", { class: "campo" }, h("span", {}, pt.l)), h("div", { class: "bolhas" }, bs),
    pt.outro && h("div", { style: "margin-top:16px" }, campoTexto(pt.outro, v[pt.k + "_o"], x => poeV(pt.k + "_o", x))));
}
function campoCara(pt, v, poeV, grande) {
  const j = CARINHAS[pt.j], idx = S.caras === 2 ? [0, 2] : [0, 1, 2];
  const bs = idx.map(i => h("button", { class: "cara", "aria-pressed": String(v[pt.k] === i), onclick: () => { const n = v[pt.k] === i ? undefined : i; v[pt.k] = n; bs.forEach((b, x) => b.setAttribute("aria-pressed", String(idx[x] === n))); poeV(pt.k, n); } }, h("span", { ic: ROSTOS[i] }), j[i]));
  const trio = h("div", { class: "trio" + (grande ? " grande" : ""), role: "group", "aria-label": pt.l || "Carinhas" }, bs);
  return pt.l ? h("div", { class: "linha-c" }, h("span", {}, pt.l), trio) : trio;
}
const mini = (b, sel) => h("span", { ic: b, class: sel });

const PERGUNTAS = {
  misto(q) {
    const v = { ...(S.a[q.id]?.v || {}) };
    const poeV = (k, x) => { if (x === undefined) delete v[k]; else v[k] = x; poe(q.id, { ...v }); };
    const caras = q.partes.filter(p => p.t === "carinha" && p.l);
    const no = h("div", { style: "display:grid;gap:22px" }, caras.length > 1 && h("div", { class: "carinhas" }, caras.map(p => campoCara(p, v, poeV))),
      q.partes.filter(p => !(caras.length > 1 && caras.includes(p))).map(p => p.t === "texto" ? campoTexto(p.l, v[p.k], x => poeV(p.k, x), p.longo, q.q) : p.t === "escolha" ? campoEscolha(p, v, poeV) : campoCara(p, v, poeV, true)));
    return { no, largo: false };
  },
  cuidadores(q) {
    const v = { ...(S.a[q.id]?.v || {}) };
    return { no: S.cuid.map(k => campoTexto(CUIDADORES[k].rotulo, v[k], x => { v[k] = x; poe(q.id, { ...v }); })) };
  },
  combinados(q) {
    const v = [...(S.a[q.id]?.v || q.itens.map(() => false))];
    return { largo: true, no: h("div", { class: "combs" }, q.itens.map((t, i) => h("button", { class: "comb", "aria-pressed": String(!!v[i]), onclick: e => {
      v[i] = !v[i]; const b = e.currentTarget; b.setAttribute("aria-pressed", String(v[i])); const m = b.querySelector(".m"); if (v[i]) { m.innerHTML = IC.ok; voz.falando || (S.voz && voz.fala(t)); } else m.textContent = i + 1; poe(q.id, [...v]);
    } }, h("span", { class: "m", ic: v[i] ? IC.ok : undefined }, v[i] ? null : String(i + 1)), t))) };
  },
  cartoes() {
    return { largo: true, no: h("div", { class: "cmag" },
      [["#472F63", IC.pular, "Pular", "Não quero falar disso agora."], ["#143C69", IC.pausa, "Pausa", "Preciso descansar um pouquinho."], ["#02596C", IC.duvida, "Não sei", "Não sei responder, e tudo bem."]]
        .map(c => h("div", { class: "cm", style: "--c:" + c[0] }, h("span", { ic: c[1], style: "display:contents" }), h("b", {}, c[2]), h("span", {}, c[3])))) };
  },
  aniversario(q) {
    const v = { anos: S.idade, ...(S.a[q.id]?.v || {}) };
    const sai = h("output", {}, v.anos + " anos"), g = () => poe(q.id, { ...v });
    const an = d => { v.anos = Math.max(3, Math.min(17, v.anos + d)); sai.textContent = v.anos + " anos"; g(); };
    const sel = (k, l, ops) => h("label", { class: "campo", style: "flex:1" }, h("span", {}, l), h("select", { class: "ent", onchange: e => { v[k] = e.target.value; g(); } }, h("option", { value: "" }, "Escolha"), ops.map(o => h("option", { value: o, selected: v[k] === o }, o))));
    return { pronto: () => { if (!S.a[q.id]?.v) g(); }, no: [
      h("div", { class: "passo", style: "background:#fff;width:max-content;padding:8px" }, h("button", { style: "background:var(--lav2)", "aria-label": "Menos", ic: IC.menos, onclick: () => an(-1) }), sai, h("button", { style: "background:var(--lav2)", "aria-label": "Mais", ic: IC.mais, onclick: () => an(1) })),
      h("div", { style: "display:flex;gap:14px" }, sel("dia", "Dia", Array.from({ length: 31 }, (_, i) => String(i + 1))), sel("mes", "Mês", ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"]))] };
  },
  cor(q) {
    const v = { ...(S.a[q.id]?.v || {}) };
    const nome = h("p", { class: "nomecor", "aria-live": "polite" });
    const bal = h("div", { ic: `<svg class="balao" viewBox="0 0 200 250" aria-hidden="true"><defs><linearGradient id="arco" x1="0" x2="1"><stop offset="0" stop-color="#D93A34"/><stop offset=".2" stop-color="#EE6732"/><stop offset=".4" stop-color="#F7C62B"/><stop offset=".6" stop-color="#1F8A55"/><stop offset=".8" stop-color="#1F5FBF"/><stop offset="1" stop-color="#6B3FA0"/></linearGradient></defs><path d="M100 184c-9 24 13 36-3 62" fill="none" stroke="#6B7780" stroke-width="3" stroke-linecap="round"/><path class="b" d="M100 8c46 0 78 36 78 82 0 47-40 86-78 88-38-2-78-41-78-88C22 44 54 8 100 8z" stroke="#27435B" stroke-width="4"/><path d="M89 186h22l-7-12h-8z" fill="#27435B"/><path d="M56 78c2-19 11-31 25-38" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="9" stroke-linecap="round"/></svg>` });
    const pinta = () => { const c = CORES.find(c => c[0] === v.cor); bal.querySelector(".b").style.fill = !c ? "#fff" : c[1] === "arco" ? "url(#arco)" : c[1]; nome.textContent = v.cor || ""; bs.forEach((b, i) => b.setAttribute("aria-pressed", String(CORES[i][0] === v.cor))); };
    const bs = CORES.map(([n, c]) => h("button", { class: "tinta", "aria-label": n, style: "background:" + (c === "arco" ? "conic-gradient(#D93A34,#EE6732,#F7C62B,#1F8A55,#1F5FBF,#6B3FA0,#D93A34)" : c), onclick: () => { v.cor = n; pinta(); poe(q.id, { ...v }); } }));
    pinta();
    return { largo: true, no: h("div", { class: "pintura" }, h("div", {}, bal, nome), h("div", { class: "tintas" }, bs)) };
  },
  cartas(q) {
    const v = { ...(S.a[q.id]?.v || {}) }, nomes = Object.fromEntries(q.itens);
    const idx = S.caras === 2 ? [0, 2] : [0, 1, 2], mesa = h("div", { class: "mesa" });
    let ultimo = null;
    const g = () => poe(q.id, { ...v });
    const monta = () => {
      const rest = q.itens.filter(i => v[i[0]] === undefined), feitas = q.itens.length - rest.length;
      const caixas = [...idx.map(i => [i, ROSTOS[i], q.rot[i]]), [3, NUNCA, q.nunca]];
      if (!rest.length) {
        mesa.replaceChildren(h("div", { class: "resumo" }, h("p", { class: "conta" }, "Prontinho! Toque numa carta se quiser mudar."), caixas.map(([i, , n]) => h("section", {}, h("h3", {}, n), h("div", { class: "mini" }, (l => l.length ? l.map(([k, nm]) => h("button", { "aria-label": "Mudar " + nm, title: nm, onclick: () => { delete v[k]; g(); monta(); } }, img(q.baralho + k))) : h("em", {}, "nenhuma"))(q.itens.filter(([k]) => v[k] === i)))))));
        return;
      }
      const [k, nm] = rest[0];
      const carta = h("div", { class: "carta nasce" }, img(q.baralho + k, nm), h("b", { "aria-live": "polite" }, nm));
      const poeC = (i, dx = 0, dy = 160) => {
        if (carta.classList.contains("voa")) return;
        v[k] = i; ultimo = k; g();
        carta.classList.remove("nasce"); carta.classList.add("voa");
        carta.style.transform = `translate(${dx}px,${dy}px) scale(.3)`; carta.style.opacity = "0";
        setTimeout(monta, matchMedia("(prefers-reduced-motion:reduce)").matches ? 0 : 260);
      };
      const bs = caixas.map(([i, s, n]) => h("button", { class: "caixa", "data-i": i, onclick: e => { const a = e.currentTarget.getBoundingClientRect(), b = carta.getBoundingClientRect(); poeC(i, a.left + a.width / 2 - b.left - b.width / 2, a.top + a.height / 2 - b.top - b.height / 2); } }, mini(s), n));
      let ini = null;
      const sobre = e => bs.find(b => { const r = b.getBoundingClientRect(); return e.clientX > r.left && e.clientX < r.right && e.clientY > r.top - 24 && e.clientY < r.bottom + 40; });
      carta.addEventListener("pointerdown", e => { ini = [e.clientX, e.clientY]; carta.setPointerCapture(e.pointerId); carta.classList.remove("nasce"); carta.classList.add("pegou"); });
      carta.addEventListener("pointermove", e => { if (!ini) return; const dx = e.clientX - ini[0], dy = e.clientY - ini[1]; carta.style.transform = `translate(${dx}px,${dy}px) rotate(${dx / 22}deg)`; const s = sobre(e); bs.forEach(b => b.classList.toggle("sobre", b === s)); });
      const solta = e => { if (!ini) return; const dx = e.clientX - ini[0], dy = e.clientY - ini[1]; ini = null; const s = e.type === "pointerup" && sobre(e); carta.classList.remove("pegou"); if (s) poeC(+s.dataset.i, dx, dy + 60); else { bs.forEach(b => b.classList.remove("sobre")); carta.style.transition = "transform .25s"; carta.style.transform = ""; setTimeout(() => { carta.style.transition = ""; }, 260); } };
      carta.addEventListener("pointerup", solta); carta.addEventListener("pointercancel", solta);
      mesa.replaceChildren(h("div", { style: "display:flex;align-items:center;gap:10px;min-height:46px" }, h("span", { class: "conta" }, `Carta ${feitas + 1} de ${q.itens.length}`), ultimo && v[ultimo] !== undefined && h("button", { class: "bt nu peq", onclick: () => { delete v[ultimo]; const u = q.itens.findIndex(i => i[0] === ultimo); ultimo = null; g(); monta(u); } }, h("span", { ic: IC.desfaz }), "Voltar uma")),
        h("div", { class: "pilha" + (rest.length === 1 ? " fim" : "") }, carta), h("div", { class: "caixas" }, bs));
    };
    monta();
    return { no: mesa, largo: true };
  },
  desenho(q, { aoSair }) {
    const v = { ...(S.a[q.id]?.v || {}) };
    let d = des(q.id);
    const retrato = innerHeight > innerWidth * 1.15;
    if (!d) d = { w: 1000, h: retrato ? 800 : 640, t: [] };
    const at = atelie({ d, mudou: () => { v.d = d.t.length > 0; poe(q.id, { ...v }); guarda.salvaDesenho(S.id, q.id, d); } });
    aoSair(at.fim);
    return { largo: true, pronto: at.pronto, no: [at.no, campoTexto(q.conta || "Quer contar sobre o desenho?", v.conta, x => { v.conta = x; poe(q.id, { ...v }); })] };
  },
  pessoas(q) {
    const paleta = ["#F7AF2B", "#78BFC0", "#F48FB1", "#88B2A0", "#B895C2", "#FACCAD", "#5BB8E0", "#EE6732"];
    const v = clone(S.a[q.id]?.v || { l: [] });
    if (!v.l.length && !v.nenhum) v.l.push({ n: "", x: "", c: 0 });
    const cx = h("div", { class: "gente" }), g = () => poe(q.id, clone(v));
    const cara = c => ROSTOS[0].replace('fill="#FFF6E6" stroke="currentColor"', `fill="${paleta[c % 8]}" stroke="#27435B"`).replace('class="f" ', "");
    const monta = foco => {
      cx.replaceChildren(...v.l.map((p, i) => {
        const r = h("button", { class: "rosto", "aria-label": "Trocar a cor do rosto", ic: cara(p.c), onclick: () => { p.c++; r.innerHTML = cara(p.c); g(); } });
        return h("div", { class: "pessoa" + (q.colLargura ? " curta" : "") }, r,
          falavel(h("input", { class: "ent nm", placeholder: "nome", "aria-label": "Nome", autocomplete: "off", maxlength: 80, value: p.n, oninput: e => { p.n = e.target.value; delete v.nenhum; g(); } })),
          (q.colLargura ? x => x : x => { const c = falavel(x); c.classList.add("sec"); return c; })(h("input", { class: "ent" + (q.colLargura ? " sec" : ""), placeholder: q.col, "aria-label": q.col, autocomplete: "off", maxlength: 60, inputmode: q.colLargura ? "numeric" : null, value: p.x, oninput: e => { p.x = e.target.value; g(); } })),
          v.l.length > 1 && h("button", { class: "fb", "aria-label": "Tirar", ic: IC.x, onclick: () => { v.l.splice(i, 1); g(); monta(); } }));
      }),
        h("div", { class: "bolhas menores" }, !v.nenhum && v.l.length < 8 && h("button", { class: "bolha", onclick: () => { v.l.push({ n: "", x: "", c: v.l.length }); monta(true); } }, h("span", { ic: IC.mais }), q.mais),
          !v.l.some(p => temTexto(p.n)) && h("button", { class: "bolha", "aria-pressed": String(!!v.nenhum), onclick: () => { if (v.nenhum) { delete v.nenhum; v.l = [{ n: "", x: "", c: 0 }]; } else { v.nenhum = true; v.l = []; } g(); monta(); } }, q.nenhum)));
      if (foco) [...cx.querySelectorAll(".nm + .mic")].at(-1)?.focus();
    };
    monta();
    return { no: cx };
  },
  emocao(q) {
    const v = { ...(S.a[q.id]?.v || {}) };
    const bs = ["pouco", "muito"].map((n, i) => h("button", { "aria-pressed": String(v.n === n), onclick: () => { v.n = v.n === n ? "" : n; bs.forEach((b, x) => b.setAttribute("aria-pressed", String(v.n === ["pouco", "muito"][x]))); poe(q.id, { ...v }); } }, h("i", { style: `width:${i ? 44 : 20}px;height:${i ? 44 : 20}px` }), n));
    return { cena: h("div", { class: "emocara" }, img("e_" + q.img, `Lino ${q.nome.toLowerCase()}`)), no: h("div", { class: "emo" },
      h("div", { class: "emocara emo-m" }, img("e_" + q.img)),
      h("div", {}, h("div", { class: "campo" }, h("span", {}, "Eu sinto isso")), h("div", { class: "quanto", role: "group", "aria-label": "Quanto" }, bs)),
      campoTexto("Fico assim quando", v.q, x => { v.q = x; poe(q.id, { ...v }); }, 1)) };
  },
  corpo(q, { aoSair }) {
    const v = clone(S.a[q.id]?.v || {}); v.cores ||= Object.fromEntries(EMO_CORPO.map(e => [e[0], e[2]]));
    let d = des(q.id) || { w: 600, h: 1141, t: [] }, sel = EMO_CORPO[0][0];
    const can = h("canvas", { role: "img", "aria-label": "Desenho de um corpo para pintar" }), bon = h("div", { class: "boneco" }, can);
    const salvaC = () => { v.d = d.t.length > 0; v.usou = [...new Set(d.t.filter(t => !t.b).map(t => t.c))]; poe(q.id, clone(v)); guarda.salvaDesenho(S.id, q.id, d); bDes.disabled = !d.t.length; };
    const motor = tela(can, d, { cor: c => v.cores[c] || c, corpo: true, mudou: salvaC, atual: () => ({ c: sel, s: 44, b: apaga }) });
    let apaga = false;
    const bs = EMO_CORPO.map(([k, n]) => h("button", { class: "sent", style: "--c:" + v.cores[k], "aria-pressed": String(k === sel), onclick: () => { sel = k; apaga = false; pinta(); } }, h("i"), n));
    const bBor = h("button", { class: "fb", "aria-label": "Borracha", ic: IC.borracha, onclick: () => { apaga = !apaga; pinta(); } });
    const bDes = h("button", { class: "fb", "aria-label": "Desfazer", ic: IC.desfaz, disabled: !d.t.length, onclick: () => { d.t.pop(); motor.pinta(); salvaC(); } });
    const tit = h("p"), lap = h("div", { class: "lapis" }, CORES.filter(c => c[1] !== "arco" && c[1] !== "#FFFFFF").map(([n, c]) => h("button", { "aria-label": n, "data-c": c, style: "--c:" + c, onclick: () => { v.cores[sel] = c; pinta(); motor.pinta(); salvaC(); } })));
    const pinta = () => { bs.forEach((b, i) => { b.style.setProperty("--c", v.cores[EMO_CORPO[i][0]]); b.setAttribute("aria-pressed", String(!apaga && EMO_CORPO[i][0] === sel)); }); bBor.setAttribute("aria-pressed", String(apaga)); tit.textContent = "Cor de " + EMO_CORPO.find(e => e[0] === sel)[1]; lap.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.c === v.cores[sel]))); };
    const bCor = h("button", { class: "bt nu peq mudacor", "aria-expanded": "false", onclick: () => { const a = caixaCor.classList.toggle("aberto"); bCor.setAttribute("aria-expanded", String(a)); } }, "Mudar a cor");
    const caixaCor = h("div", { class: "trocacor" }, h("div", { style: "display:flex;align-items:center;justify-content:space-between;gap:8px" }, tit, h("div", { class: "ponta" }, bCor, bBor, bDes)), lap);
    pinta(); aoSair(motor.fim);
    return { largo: true, pronto: motor.pronto, no: h("div", { class: "corpao" }, bon, h("div", {}, h("div", { class: "sents" }, bs), caixaCor)) };
  },
  calma(q) {
    const v = { l: [], ...(S.a[q.id]?.v || {}) };
    return { largo: true, no: [h("div", { class: "gcartas" }, CALMA.map(([k, n]) => h("button", { class: "gc", "aria-pressed": String(v.l.includes(k)), onclick: e => { v.l = v.l.includes(k) ? v.l.filter(x => x !== k) : [...v.l, k]; e.currentTarget.setAttribute("aria-pressed", String(v.l.includes(k))); poe(q.id, { ...v }); } }, img("k_" + k), n, h("span", { class: "sel", ic: IC.ok })))),
      campoTexto("Outra coisa que me ajuda", v.o, x => { v.o = x; poe(q.id, { ...v }); })] };
  },
  desejos(q) {
    const v = [...(S.a[q.id]?.v || ["", "", ""])]; let sel = 0;
    const bs = [0, 1, 2].map(i => h("button", { class: "bolhao", onclick: () => { sel = i; ouvido.para(); pinta(); } }));
    const caixa = h("div");
    const rot = i => { const t = v[i].trim(); bs[i].textContent = t ? (t.length > 36 ? t.slice(0, 34) + "…" : t) : `${i + 1}º desejo`; };
    const pinta = () => { bs.forEach((b, i) => { b.setAttribute("aria-pressed", String(i === sel)); rot(i); }); const i = sel; caixa.replaceChildren(campoTexto(`Meu ${i + 1}º desejo é`, v[i], x => { v[i] = x; rot(i); poe(q.id, [...v]); }, 1)); };
    pinta();
    return { no: [h("div", { class: "bolhoes" }, bs), caixa] };
  }
};

/* ───────────── desenho ───────────── */
function traca(c, t, cor) {
  const p = t.p; if (!p.length) return;
  c.globalCompositeOperation = t.b ? "destination-out" : "source-over";
  c.strokeStyle = c.fillStyle = t.b ? "#000" : cor(t.c); c.lineWidth = t.s; c.lineCap = c.lineJoin = "round";
  let x = p[0], y = p[1];
  c.beginPath();
  if (p.length < 4) { c.arc(x, y, t.s / 2, 0, 7); c.fill(); return; }
  c.moveTo(x, y);
  for (let i = 2; i < p.length; i += 2) { const nx = x + p[i], ny = y + p[i + 1]; c.quadraticCurveTo(x, y, (x + nx) / 2, (y + ny) / 2); x = nx; y = ny; }
  c.lineTo(x, y); c.stroke();
}
let recursosP = null, IMGS = {};
const script = src => new Promise((ok, ruim) => { const s = h("script", { src }); s.onload = ok; s.onerror = () => { s.remove(); ruim(new Error(src)); }; document.head.append(s); });
const carregaImg = src => new Promise((ok, ruim) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ruim; i.src = src; });
function recursos() {
  return recursosP ||= (async () => { if (!window.RECURSOS) await script("js/recursos.js"); for (const k of ["linha", "mascara", "logo", "festa"]) IMGS[k] = await carregaImg(RECURSOS[k]); return RECURSOS; })().catch(e => { recursosP = null; throw e; });
}
/* pinta o desenho inteiro num canvas; no corpo, a tinta fica só dentro do contorno */
function compoe(can, d, { cor = c => c, corpo = false, fundo } = {}) {
  const c = can.getContext("2d"), k = can.width / d.w;
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = "source-over"; c.clearRect(0, 0, can.width, can.height);
  c.save(); c.scale(k, k); d.t.forEach(t => traca(c, t, cor)); c.restore();
  if (corpo && IMGS.mascara) { c.globalCompositeOperation = "destination-in"; c.drawImage(IMGS.mascara, 0, 0, can.width, can.height); c.globalCompositeOperation = "source-over"; c.drawImage(IMGS.linha, 0, 0, can.width, can.height); }
  if (corpo && IMGS.mascara) { c.globalCompositeOperation = "destination-over"; const m = compoe.m ||= (() => { const x = h("canvas", { width: 600, height: 1141 }), y = x.getContext("2d"); y.drawImage(IMGS.mascara, 0, 0, 600, 1141); y.globalCompositeOperation = "source-in"; y.fillStyle = "#fff"; y.fillRect(0, 0, 600, 1141); return x; })(); c.drawImage(m, 0, 0, can.width, can.height); }
  if (fundo) { c.globalCompositeOperation = "destination-over"; c.fillStyle = fundo; c.fillRect(0, 0, can.width, can.height); }
  c.globalCompositeOperation = "source-over";
}
function tela(can, d, { cor = c => c, corpo, mudou, atual }) {
  let ativo = null, t = null, ux, uy, quadro = 0, ro;
  const pinta = () => compoe(can, d, { cor, corpo });
  const agenda = () => { quadro ||= requestAnimationFrame(() => { quadro = 0; pinta(); }); };
  const mede = () => { const r = can.getBoundingClientRect(), k = Math.min(2, devicePixelRatio || 1), w = Math.round(r.width * k); if (!w) return; const a = Math.round(w * d.h / d.w); if (can.width !== w || can.height !== a) { can.width = w; can.height = a; } pinta(); };
  const ponto = e => { const r = can.getBoundingClientRect(); return [Math.round((e.clientX - r.left) / r.width * d.w), Math.round((e.clientY - r.top) / r.height * d.h)]; };
  can.addEventListener("pointerdown", e => { if (ativo !== null || e.button > 0) return; e.preventDefault(); ativo = e.pointerId; can.setPointerCapture(ativo); const a = atual(); [ux, uy] = ponto(e); t = { c: a.c, s: a.s, p: [ux, uy] }; if (a.b) t.b = 1; d.t.push(t); agenda(); });
  can.addEventListener("pointermove", e => { if (e.pointerId !== ativo || !t) return; for (const ev of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) { const [x, y] = ponto(ev), dx = x - ux, dy = y - uy; if (dx * dx + dy * dy < 14) continue; t.p.push(dx, dy); ux = x; uy = y; } agenda(); });
  const fim = e => { if (e.pointerId !== ativo) return; ativo = null; t = null; mudou(); };
  can.addEventListener("pointerup", fim); can.addEventListener("pointercancel", fim);
  return { pinta, mede, pronto: () => { ro = new ResizeObserver(mede); ro.observe(can); if (corpo) recursos().then(pinta, () => toast("Não consegui carregar o desenho do corpo")); }, fim: () => ro?.disconnect() };
}
function atelie({ d, mudou }) {
  let cor = "#2B3035", tam = 14, apaga = false, cheio = false;
  const can = h("canvas", { role: "img", "aria-label": "Folha para desenhar" });
  const papel = h("div", { class: "papel", style: `aspect-ratio:${d.w}/${d.h}` }, can);
  const m = tela(can, d, { mudou: () => { mudou(); estado(); }, atual: () => ({ c: cor, s: apaga ? tam * 2.4 : tam, b: apaga }) });
  const cores = CORES.filter(c => c[1] !== "arco" && c[1] !== "#FFFFFF");
  const lap = h("div", { class: "lapis" }, cores.map(([n, c]) => h("button", { "aria-label": n, "data-c": c, style: "--c:" + c, onclick: () => { cor = c; apaga = false; estado(); } })));
  const pts = [[7, 8, "Ponta fina"], [14, 14, "Ponta média"], [30, 22, "Ponta grossa"]].map(([s, px, l]) => h("button", { class: "fb", "aria-label": l, "data-s": s, onclick: () => { tam = s; estado(); } }, h("i", { style: `width:${px}px;height:${px}px` })));
  const bor = h("button", { class: "fb", "aria-label": "Borracha", ic: IC.borracha, onclick: () => { apaga = !apaga; estado(); } });
  const dfz = h("button", { class: "fb", "aria-label": "Desfazer", ic: IC.desfaz, onclick: () => { d.t.pop(); m.pinta(); mudou(); estado(); } });
  const lix = h("button", { class: "fb", "aria-label": "Apagar tudo", ic: IC.lixo, onclick: () => dialogo({ titulo: "Apagar o desenho?", texto: "A folha volta a ficar em branco.", botoes: [{ t: "Não, deixar" }, { t: "Apagar", c: "perigo", f: () => { d.t.length = 0; m.pinta(); mudou(); estado(); } }] }) });
  const tel = h("button", { class: "fb", "aria-label": "Folha grande", ic: IC.cheia, onclick: () => { cheio = !cheio; no.classList.toggle("cheio", cheio); if (cheio && innerHeight > innerWidth) d.h = Math.max(d.h, Math.min(1700, Math.round((innerHeight - 210) / (innerWidth - 24) * d.w))); ajusta(); m.mede(); tel.innerHTML = cheio ? IC.x : IC.cheia; tel.setAttribute("aria-label", cheio ? "Folha normal" : "Folha grande"); } });
  const no = h("div", { class: "atelie" }, papel, h("div", { class: "ferram" }, lap, h("div", { class: "ponta" }, pts, bor, dfz, lix, tel)));
  const ajusta = () => { papel.style.aspectRatio = `${d.w}/${d.h}`; papel.style.maxWidth = (cheio ? `calc((100dvh - ${innerWidth < 640 ? 200 : 100}px) * ${d.w / d.h})` : `max(220px, calc(47dvh * ${d.w / d.h}))`); };
  const estado = () => { lap.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(!apaga && b.dataset.c === cor))); pts.forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.s === tam))); bor.setAttribute("aria-pressed", String(apaga)); dfz.disabled = lix.disabled = !d.t.length; };
  ajusta(); estado();
  return { no, pronto: m.pronto, fim: m.fim };
}

/* ───────────── leitura das respostas ───────────── */
const nomeOp = (lista, k) => (lista.find(i => i[0] === k) || [k, k])[1];
function linhas(s, q) {
  const r = s.a[q.id], v = r?.v;
  if (!respondida(r)) return r?.s === "pulou" ? { status: "Pulou" } : r?.s === "naosei" ? { status: "Disse “não sei”" } : null;
  const L = [];
  const add = (l, x) => { if (Array.isArray(x)) x = x.join(", "); if (x !== undefined && x !== null && String(x).trim() !== "") L.push(l ? `${l}: ${x}` : String(x)); };
  switch (q.tipo) {
    case "misto": q.partes.forEach(p => { add(p.l.replace(/[…?]$/, ""), p.t === "carinha" ? (v[p.k] === undefined ? "" : CARINHAS[p.j][v[p.k]]) : v[p.k]); if (p.outro) add(p.outro, v[p.k + "_o"]); }); break;
    case "cuidadores": Object.entries(v).forEach(([k, x]) => add(CUIDADORES[k]?.nome, x)); break;
    case "combinados": add("", `Aceitou ${v.filter(Boolean).length} de ${v.length} combinados`); break;
    case "aniversario": add("Idade", v.anos + " anos"); add("Aniversário", v.dia && v.mes ? `${v.dia} de ${v.mes}` : v.mes || (v.dia && "dia " + v.dia)); break;
    case "cor": add("", v.cor); break;
    case "cartas": [0, 1, 2, 3].forEach(i => add(i < 3 ? q.rot[i] : q.nunca, q.itens.filter(([k]) => v[k] === i).map(x => x[1]))); break;
    case "desenho": add(q.conta || "Contou", v.conta); break;
    case "pessoas": if (v.nenhum) add("", q.nenhum); else v.l.filter(p => temTexto(p.n) || temTexto(p.x)).forEach(p => add("", [p.n || "(sem nome)", p.x && (q.colLargura ? `${p.x} ${/^\d+$/.test(p.x) ? (p.x === "1" ? "ano" : "anos") : ""}`.trim() : p.x)].filter(Boolean).join(", "))); break;
    case "emocao": add("Sente", v.n); add("Fica assim quando", v.q); break;
    case "corpo": break;
    case "calma": add("Ajuda", v.l.map(k => nomeOp(CALMA, k))); add("Outra coisa", v.o); break;
    case "desejos": v.forEach((x, i) => add(`${i + 1}º desejo`, x)); break;
  }
  return { L, des: ["desenho", "corpo"].includes(q.tipo) && v.d ? q.id : null, corpo: q.tipo === "corpo" ? v : null };
}
const doRel = s => [CHEGADA, ...PARADAS.filter(p => s.paradas.includes(p.id) || s.feitos.includes(p.id)), FINAL];
const perguntasDe = (s, p) => p.qs.filter(q => q.tipo !== "cartoes" && (q.tipo !== "cuidadores" || s.cuid.length));
function resumo(s) {
  const a = s.a, R = [], v = id => a[id]?.v, add = (t, x) => { x = [x].flat().filter(temTexto); if (x.length) R.push([t, x.join(", ")]); };
  const cartas = (id, l, i) => v(id) ? l.filter(([k]) => v(id)[k] === i).map(x => x[1]) : [];
  add("Interesses", [v("animal")?.animal, v("assunto")?.x, v("desenhoanimado")?.desenho, v("desenhoanimado")?.personagem, v("favorita")?.brincadeira, v("favorita")?.brinquedo, v("jogomusica")?.jogo, v("jogomusica")?.musica, ...cartas("brincadeiras", BRINCADEIRAS, 0)]);
  add("Comidas que ama", [...cartas("comidas", COMIDAS, 0), v("outras")?.amo]);
  add("Comidas que não gosta", [...cartas("comidas", COMIDAS, 2), v("outras")?.nao]);
  add("Comidas que nunca provou", cartas("comidas", COMIDAS, 3));
  add("Incômodo com comida (cheiro, cor, textura)", v("incomoda")?.x);
  const sen = PARADAS.find(p => p.id === "jeito").qs[0];
  add("Sensações de que não gosta", sen.partes.filter(p => v("sentidos")?.[p.k] === 2).map(p => p.l.toLowerCase()));
  const emo = PARADAS.flatMap(p => p.qs).filter(q => q.tipo === "emocao");
  add("Sentimentos marcados como “muito”", emo.filter(q => v(q.id)?.n === "muito").map(q => q.nome.toLowerCase()));
  add("O que ajuda a ficar bem", [...(v("calma")?.l || []).map(k => nomeOp(CALMA, k)), v("calma")?.o]);
  add("Quem ajuda", [v("ajuda")?.x, v("quemajuda")?.x]);
  add("Queria ajuda com", v("ajudar")?.x);
  const st = m => doRel(s).flatMap(p => perguntasDe(s, p).filter(q => a[q.id]?.s === m && !respondida(a[q.id])).map(q => q.q.replace(/[…]$/, "")));
  add("Perguntas que pulou", st("pulou")); add("Perguntas com “não sei”", st("naosei"));
  if (s.pausas.length) add("Pausas", `${s.pausas.length} (${[...new Set(s.pausas.map(p => p.p))].join(", ")})`);
  return R;
}
const duracao = s => { const m = Math.round(s.segs / 60); return m < 1 ? "menos de 1 min" : `${m} min`; };
const cabec = s => `${s.idade} anos · ${dataBR(s.criado)} · ${duracao(s)} de viagem · ${s.feitos.filter(i => PARADAS.some(p => p.id === i)).length} de ${s.paradas.length} paradas`;
function textoRel(s) {
  const o = [`O MAPA DO MEU MUNDO`, `${s.ini || "Sem iniciais"} · ${cabec(s)}`, ""];
  const r = resumo(s); if (r.length) { o.push("LEITURA RÁPIDA"); r.forEach(([t, x]) => o.push(`${t}: ${x}`)); o.push(""); }
  doRel(s).forEach(p => { const b = []; perguntasDe(s, p).forEach(q => { const l = linhas(s, q); if (l) b.push(q.q, ...(l.status ? [`  (${l.status})`] : l.L.map(x => "  " + x)), ...(l.des ? ["  [desenho no app e no PDF]"] : [])); }); if (b.length) o.push(p.nome.toUpperCase(), ...b, ""); });
  const n = NOTAS.filter(([k]) => temTexto(s.notas[k])); if (n.length) { o.push("ANOTAÇÕES DO MAYRON"); n.forEach(([k, t]) => o.push(`${t}: ${s.notas[k]}`)); o.push(""); }
  o.push("Entrevista lúdica. Não é teste e não tem pontuação.", "Mayron Simões · Psicólogo CRP 16/7824");
  return o.join("\n");
}
function canvasDesenho(s, qid, corpo, larg) {
  const d = guarda.desenhos[s.id + "__" + qid]; if (!d) return null;
  const c = h("canvas", { width: larg, height: Math.round(larg * d.h / d.w), role: "img", "aria-label": corpo ? "Corpo pintado pela criança" : "Desenho da criança", class: corpo ? "co" : null });
  compoe(c, d, { cor: k => corpo?.cores?.[k] || k, corpo: !!corpo, fundo: "#ffffff" });
  return c;
}

/* ───────────── área do Mayron ───────────── */
function telaAdulto(aba = "viagens") {
  telaAtual = "adulto"; relogio = 0; S = null;
  const cx = h("div", { role: "tabpanel" });
  const viagens = () => {
    const l = Object.values(guarda.viagens).sort((a, b) => b.atualizado - a.atualizado);
    troca(cx, h("p", { class: "salvo", style: "margin-bottom:16px" }, guarda.onde()), guarda.erro && h("p", { class: "aviso", role: "alert" }, "A última resposta ainda não foi salva. Estou tentando de novo; confira sua conexão."),
      l.length ? h("div", { class: "viagens" }, l.map(s => { const f = s.feitos.filter(i => s.paradas.includes(i)).length; return h("button", { class: "viagem", onclick: () => telaRelatorio(s) }, h("b", {}, s.ini || "Sem iniciais"), h("small", {}, `${s.idade} anos · ${dataBR(s.criado)}`), h("small", {}, s.fim ? "Viagem completa" : `${f} de ${s.paradas.length} paradas`), h("div", { class: "trilho" }, h("i", { style: `width:${s.fim ? 100 : f / s.paradas.length * 100}%` }))); }))
        : h("div", { class: "vazio" }, img("lino"), h("p", {}, guarda.modo === "carregando" ? "Abrindo as viagens…" : "Nenhuma viagem ainda. Quando a primeira criança começar, as respostas aparecem aqui."), h("button", { class: "bt", onclick: () => telaPreparar() }, "Preparar uma viagem")));
  };
  const guia = () => cx.replaceChildren(h("div", { class: "guia" }, GUIA.map(([t, l]) => h("section", { class: "bloco" }, h("h2", {}, t), h("ul", {}, l.map(x => h("li", {}, x))))), h("section", { class: "bloco refs" }, h("h2", {}, "Referências"), h("ul", {}, REFERENCIAS.map(x => h("li", {}, x))))));
  const bs = [["viagens", "Viagens"], ["guia", "Guia de uso"]].map(([k, t]) => h("button", { role: "tab", "aria-selected": String(k === aba), onclick: () => telaAdulto(k) }, t));
  escuta(aba === "viagens" ? viagens : null);
  aba === "viagens" ? viagens() : guia();
  mostra(h("div", { class: "pag entra" }, h("div", { class: "topo" }, h("button", { class: "ib", "aria-label": "Voltar ao início", ic: IC.volta, onclick: telaInicio }), h("h1", {}, "Área do Tio Mayron")), h("div", { class: "abas", role: "tablist" }, bs), cx), { foco: "h1" });
}
async function telaRelatorio(s) {
  telaAtual = "relatorio"; relogio = 0; escuta(null);
  mostra(h("div", { class: "pag" }, h("p", { class: "salvo" }, "Abrindo a viagem…")));
  const [okD] = await Promise.all([guarda.carregaDesenhos(s.id), recursos().catch(() => null)]);
  if (telaAtual !== "relatorio") return;
  s = guarda.viagens[s.id] || s;
  const R = resumo(s); let tn = 0;
  const bPdf = h("button", { class: "bt", hidden: true, onclick: () => baixa(bPdf, () => pdfRelatorio(s), `Mapa do Meu Mundo - ${(s.ini || "viagem").replace(/[^\p{L}\d ._-]/gu, "")}.pdf`) }, h("span", { ic: IC.baixa }), "Baixar PDF");
  const paradas = doRel(s).map(p => { const it = perguntasDe(s, p).map(q => [q, linhas(s, q)]).filter(x => x[1]); return it.length > 0 && h("section", { class: "bloco rel" }, h("h2", { style: "color:" + p.cor }, p.nome), it.map(([q, l]) => [h("h3", {}, q.q), l.status && h("p", { class: "nada" }, l.status), l.L?.map(x => h("p", {}, x)), l.corpo && h("p", {}, "Pintou: " + (l.corpo.usou || []).map(k => `${nomeOp(EMO_CORPO, k)} (${(CORES.find(c => c[1] === l.corpo.cores[k]) || ["outra cor"])[0]})`).join(", ")), l.des && (canvasDesenho(s, l.des, l.corpo, l.corpo ? 400 : 880) || h("p", { class: "nada" }, "O desenho não abriu agora."))])); });
  mostra(h("div", { class: "pag entra" },
    h("div", { class: "topo" }, h("button", { class: "ib", "aria-label": "Voltar para as viagens", ic: IC.volta, onclick: () => telaAdulto() }), h("div", { style: "flex:1;min-width:0" }, h("h1", {}, s.ini || "Sem iniciais"), h("p", { style: "color:var(--cinza);font-size:16px" }, cabec(s)))),
    !okD && h("p", { class: "aviso" }, "Os desenhos não abriram. Confira a conexão e abra a viagem de novo."),
    h("div", { class: "acoesrel" }, bPdf,
      h("button", { class: "bt claro", onclick: async () => { const t = textoRel(s); try { await navigator.clipboard.writeText(t); toast("Texto copiado"); } catch { const a = h("textarea", { style: "position:fixed;opacity:0" }); a.value = t; document.body.append(a); a.select(); const ok = document.execCommand("copy"); a.remove(); toast(ok ? "Texto copiado" : "Não consegui copiar. Use o PDF."); } } }, h("span", { ic: IC.copia }), "Copiar texto"),
      h("button", { class: "bt claro", onclick: () => { s.fim = false; abre(s); } }, "Continuar a viagem"),
      h("button", { class: "bt nu", style: "color:#A3263F", onclick: () => dialogo({ titulo: "Excluir esta viagem?", texto: "Respostas, desenhos e anotações serão apagados. Não dá para desfazer.", botoes: [{ t: "Manter" }, { t: "Excluir", c: "perigo", f: async () => { await guarda.apaga(s); telaAdulto(); toast("Viagem excluída"); } }] }) }, h("span", { ic: IC.lixo }), "Excluir")),
    R.length > 0 && h("section", { class: "bloco" }, h("h2", {}, "Leitura rápida"), h("p", { class: "dica" }, "Só reúne o que a criança marcou ou disse. A interpretação é sua."), h("div", { class: "leitura" }, R.map(([t, x]) => h("div", {}, h("h3", {}, t), h("p", {}, x))))),
    paradas.some(Boolean) ? paradas : h("div", { class: "bloco vazio" }, h("p", {}, "Ainda não há respostas nesta viagem.")),
    h("section", { class: "bloco" }, h("h2", {}, "Anotações"), h("p", { class: "dica" }, "Só você vê. Entram no PDF e no texto copiado."), h("div", { style: "display:grid;gap:18px" }, NOTAS.map(([k, t]) => campoTexto(t, s.notas[k], x => { s.notas[k] = x; clearTimeout(tn); tn = setTimeout(() => guarda.salva(s), 600); }, 1))))), { foco: "h1" });
  podeBaixar().then(ok => { bPdf.hidden = !ok; });
}

/* ───────────── PDF ───────────── */
let dl;
async function podeBaixar() { if (dl === undefined) { try { dl = window.claude?.use ? await claude.use("downloads") : null; } catch { dl = null; } } return !!dl || !window.claude?.use; }
async function baixa(b, faz, nome) {
  if (b.disabled) return; b.disabled = true;
  try {
    const doc = await faz(), blob = doc.output("blob");
    if (dl) await dl.save({ filename: nome, data: blob });
    else if (matchMedia("(any-pointer:coarse)").matches && navigator.canShare?.({ files: [new File([blob], nome, { type: "application/pdf" })] })) {
      const arq = { files: [new File([blob], nome, { type: "application/pdf" })] };
      const envia = () => navigator.share(arq);
      await envia().catch(e => { if (e?.name === "AbortError") return; dialogo({ titulo: "PDF pronto", texto: "Escolha onde salvar ou para quem enviar.", botoes: [{ t: "Salvar ou enviar", f: () => envia().catch(() => {}) }, { t: "Agora não", c: "claro" }] }); });
    }
    else { const u = URL.createObjectURL(blob); h("a", { href: u, download: nome }).click(); setTimeout(() => URL.revokeObjectURL(u), 5000); }
  } catch (e) { if (!/declin|cancel|denied/i.test(String(e?.code || ""))) toast("O PDF não saiu. Tente de novo."); }
  b.disabled = false;
}
async function novoPdf(o) {
  await Promise.all([window.jspdf || script(window.JSPDF || "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"), recursos()]);
  const d = new jspdf.jsPDF({ unit: "mm", format: "a4", compress: true, ...o });
  for (const [k, b] of Object.entries(RECURSOS.fontes)) { d.addFileToVFS(k + ".ttf", b); d.addFont(k + ".ttf", k, "normal"); }
  return d;
}
const limpo = t => String(t).replace(/[^\u0020-\u017F\u2010-\u2026\u20AC\n]/gu, "").trim();
async function pdfRelatorio(s) {
  const d = await novoPdf(), L = 22, W = 166; let y = 0;
  const topo = () => { d.addImage(RECURSOS.logo, "PNG", L, 11, 19, 19 * IMGS.logo.height / IMGS.logo.width, "logo", "FAST"); d.setTextColor(5, 75, 87); d.setFont("titulo").setFontSize(13).text("Mayron Simões", L + 24, 18); d.setFont("texto").setFontSize(8.5).text("PSICÓLOGO | CRP 16/7824", L + 24, 23, { charSpace: .5 }); y = 40; };
  const cabe = a => { if (y + a > 276) { d.addPage(); topo(); } };
  const escreve = (t, { f = "texto", s: tam = 11, c = [43, 48, 53], x = 0, dep = 1.5 } = {}) => { d.setFont(f).setFontSize(tam); const al = tam * .47; for (const l of d.splitTextToSize(limpo(t), W - x)) { cabe(al); d.setFont(f).setFontSize(tam).setTextColor(...c); d.text(l, L + x, y); y += al; } y += dep; };
  const tit = (t, c) => { cabe(26); y += 5; escreve(t, { f: "titulo", s: 15, c, dep: 2.5 }); };
  const rgb = x => [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16));
  topo();
  y += 3; escreve("O Mapa do Meu Mundo", { f: "titulo", s: 24, c: [2, 89, 108], dep: 1 });
  escreve(`${s.ini || "Sem iniciais"}  ·  ${cabec(s)}`, { c: [91, 103, 112], dep: 3 });
  const R = resumo(s);
  if (R.length) { tit("Leitura rápida", [2, 89, 108]); R.forEach(([t, x]) => { cabe(12); escreve(t, { f: "forte", s: 10.5, dep: 0 }); escreve(x, { dep: 2.5 }); }); }
  for (const p of doRel(s)) {
    const it = perguntasDe(s, p).map(q => [q, linhas(s, q)]).filter(x => x[1]); if (!it.length) continue;
    tit(p.nome, rgb(p.cor));
    for (const [q, l] of it) {
      cabe(13); escreve(q.q, { f: "forte", s: 11, dep: .3 });
      if (l.status) escreve(l.status, { c: [91, 103, 112], dep: 0 });
      l.L?.forEach(x => escreve(x, { dep: 0 }));
      if (l.corpo) escreve("Pintou: " + (l.corpo.usou || []).map(k => `${nomeOp(EMO_CORPO, k)} (${(CORES.find(c => c[1] === l.corpo.cores[k]) || ["outra cor"])[0]})`).join(", "), { dep: 1 });
      if (l.des) { const c = canvasDesenho(s, l.des, l.corpo, l.corpo ? 600 : 1100); if (c) { const larg = l.corpo ? 44 : Math.min(110, 84 * c.width / c.height), alt = larg * c.height / c.width; y += 1; cabe(alt + 4); d.addImage(c.toDataURL("image/jpeg", .86), "JPEG", L, y - 3, larg, alt); if (!l.corpo) d.setDrawColor(227, 234, 236).setLineWidth(.3).roundedRect(L, y - 3, larg, alt, 2, 2); y += alt + 3; } }
      y += 3;
    }
  }
  const N = NOTAS.filter(([k]) => temTexto(s.notas[k])); if (N.length) { tit("Anotações do Mayron", [2, 89, 108]); N.forEach(([k, t]) => { cabe(12); escreve(t, { f: "forte", s: 11, dep: .3 }); escreve(s.notas[k], { dep: 3 }); }); }
  const n = d.getNumberOfPages();
  for (let i = 1; i <= n; i++) { d.setPage(i); d.setFillColor(250, 204, 173).rect(0, 293, 130, 4, "F"); for (let k = 0; k < 40; k++) { const f = k / 40; d.setFillColor(250 + 5 * f, 204 + 51 * f, 173 + 82 * f).rect(130 + k * 2, 293, 2.1, 4, "F"); } d.setFont("texto").setFontSize(8.5).setTextColor(91, 103, 112); d.text("Entrevista lúdica. Não é teste e não tem pontuação. Documento sigiloso.", L, 287); d.text(`${i} de ${n}`, 188, 287, { align: "right" }); }
  return d;
}
async function pdfCertificado(s) {
  const d = await novoPdf({ orientation: "landscape" });
  d.setFillColor(247, 245, 241).rect(0, 0, 297, 210, "F"); d.setFillColor(255, 255, 255).roundedRect(12, 12, 273, 186, 8, 8, "F"); d.setDrawColor(250, 204, 173).setLineWidth(1).roundedRect(17, 17, 263, 176, 6, 6);
  const f = IMGS.festa, a = 122; d.addImage(RECURSOS.festa, "PNG", 26, 42, a * f.width / f.height, a);
  const X = 140, W = 128; let y = 62;
  d.setFont("titulo").setFontSize(29).setTextColor(2, 89, 108); for (const l of d.splitTextToSize("Certificado de Explorador do Meu Mundo", W)) { d.text(l, X, y); y += 12.5; }
  y += 6; d.setFontSize(24).setTextColor(180, 69, 26); for (const l of d.splitTextToSize(limpo(nomeCertDe(s)), W).slice(0, 2)) { d.text(l, X, y); y += 11; }
  d.setFont("texto").setFontSize(15).setTextColor(43, 48, 53); for (const l of d.splitTextToSize("mostrou o mapa do seu mundo com muita coragem!", W)) { d.text(l, X, y); y += 7.5; }
  d.setFontSize(12).setTextColor(91, 103, 112).text(dataBR(s.atualizado), X, y + 3);
  const lg = IMGS.logo; d.addImage(RECURSOS.logo, "PNG", X, 160, 18, 18 * lg.height / lg.width); d.setFont("titulo").setFontSize(13).setTextColor(5, 75, 87).text("Mayron Simões", X + 23, 167); d.setFont("texto").setFontSize(9).text("PSICÓLOGO | CRP 16/7824", X + 23, 172, { charSpace: .5 });
  return d;
}
const nomeCertDe = s => temTexto(s.a.nome?.v?.nome) ? s.a.nome.v.nome : s.ini || "Você";

/* ───────────── começa ───────────── */
/* versão independente: funciona sem internet e se atualiza sozinha, só na tela inicial */
if (window.BANCO && "serviceWorker" in navigator) {
  const tinha = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register("sw.js").then(reg => document.addEventListener("visibilitychange", () => { if (!document.hidden) reg.update().catch(() => {}); })).catch(() => {});
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (!tinha) return; atualizar = true; if (telaAtual === "inicio") location.reload(); });
}
telaInicio();
/* em alguns navegadores, permitir o microfone recarrega a página: volta para onde estava */
try {
  const m = JSON.parse(sessionStorage.getItem(VOLTA) || "null"); sessionStorage.removeItem(VOLTA);
  if (m && Date.now() - m.t < 180000) {
    if (m.n) telaPreparar(m.n);
    else {
      const volta = async () => {
        if (telaAtual !== "inicio") return guarda.ouvintes.delete(volta);
        const v = guarda.viagens[m.id]; if (!v) return;
        guarda.ouvintes.delete(volta); await guarda.carregaDesenhos(v.id);
        if (telaAtual === "inicio") { S = v; telaParada(m.parada, m.passo); }
      };
      guarda.ouvintes.add(volta);
    }
  }
} catch {}
guarda.inicia();
voz.inicia();
voz.vozes();
ouvido.inicia();
}
