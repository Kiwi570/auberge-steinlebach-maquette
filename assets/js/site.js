/* Effets propres à l'Auberge du Steinlebach. Le socle gère l'ouverture, les transitions, l'en-tête, le menu,
   les boucles, les mesures et la bibliothèque d'effets (posés par attributs dans les pages).
   Effets du plan (data-effet) : mer-de-nuages, neige, medaillon, assiettes, chemin-acces, eventail, volets, grande-date. */
import { demarrer, boucle, versObjet, quand, rafraichir } from './socle/index.js?v=2';
import { init as initAgenda } from './modules/agenda-des-dates/module.js?v=2';

const gsap = window.gsap;
const ST = window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const html = document.documentElement;

/* ——— Saison : bascule hiver / été, gardée pendant la visite ——— */
function saisons() {
  const poser = (v) => {
    html.setAttribute('data-saison', v);
    try { sessionStorage.setItem('saison', v); } catch (e) {}
    $$('[data-choisir-saison]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.choisirSaison === v)));
    try { rafraichir && rafraichir(); } catch (e) {}
    if (ST) requestAnimationFrame(() => ST.refresh());
  };
  $$('[data-choisir-saison]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.choisirSaison === html.dataset.saison));
    b.addEventListener('click', () => poser(b.dataset.choisirSaison));
  });
  $$('[data-bascule-saison]').forEach((b) => b.addEventListener('click', () => poser(html.dataset.saison === 'hiver' ? 'ete' : 'hiver')));
}

/* ——— Fermeture annuelle : affichée seulement pendant la période (donnée réelle du site) ——— */
function statut() {
  const el = $('[data-statut]');
  if (!el) return;
  const j = new Date(); j.setHours(12, 0, 0, 0);
  const jour = (v, fin) => new Date(`${v}T${fin ? '23:59' : '00:00'}`);
  const { fermeDebut, reouverture, finHiver, statutOuvert, statutFerme } = el.dataset;
  if (j >= jour(fermeDebut) && j < jour(reouverture)) { el.textContent = statutFerme; el.closest('.ouv-info')?.classList.add('ouv-info--ferme'); }
  else if (j >= jour(reouverture) && j <= jour(finHiver, true)) el.textContent = statutOuvert;
}

/* ——— Neige : flocons légers sur la photo d'hiver (boucle arrêtée hors écran et en été) ——— */
function neige() {
  const canvas = $('[data-neige]');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  let w = 0, h = 0, flocons = [];
  const mesurer = () => {
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = w < 700 ? 70 : 150;
    flocons = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, r: 1.2 + Math.random() * 2.8, v: 18 + Math.random() * 34, p: Math.random() * 6.28, a: .45 + Math.random() * .5 }));
  };
  mesurer();
  new ResizeObserver(mesurer).observe(canvas);
  boucle(canvas, (dt, t) => {
    if (html.dataset.saison !== 'hiver') { ctx.clearRect(0, 0, w, h); return; }
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#ffffff';
    for (const f of flocons) {
      f.y += f.v * dt; f.x += Math.sin(t * .8 + f.p) * 10 * dt;
      if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; }
      ctx.globalAlpha = f.a;
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.2832); ctx.fill();
    }
  });
}

/* ——— Brume : un voile sur la photo d'ouverture, que la souris ou le doigt écarte.
   Elle se lève doucement d'elle-même, puis revient là où on l'a écartée (boucle arrêtée hors écran). ——— */
function brume() {
  const canvas = $('[data-brume]');
  if (!canvas) return;
  const zone = canvas.closest('.ouv') || canvas.parentElement;
  const indice = $('[data-brume-indice]');
  const ctx = canvas.getContext('2d');
  const masque = document.createElement('canvas'), mctx = masque.getContext('2d');
  const ech = .5;
  let w = 1, h = 1, nappes = [], debut = 0, dernier = null, vu = false, reste = 0;
  const mesurer = () => {
    w = Math.max(1, Math.round(canvas.clientWidth * ech)); h = Math.max(1, Math.round(canvas.clientHeight * ech));
    canvas.width = masque.width = w; canvas.height = masque.height = h;
    const etroit = canvas.clientWidth < 700;
    nappes = Array.from({ length: etroit ? 6 : 9 }, (_, i) => ({ x: Math.random() * w, y: h * (.2 + Math.random() * .8), r: w * (etroit ? .5 : .3) * (.7 + Math.random() * .6), v: (10 + Math.random() * 14) * ech * (i % 2 ? 1 : -1), a: .3 + Math.random() * .3, p: Math.random() * 6.28 }));
  };
  mesurer();
  new ResizeObserver(mesurer).observe(canvas);
  const ecarter = (x, y, r) => {
    const g = mctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(0,0,0,.9)'); g.addColorStop(.5, 'rgba(0,0,0,.6)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    mctx.globalCompositeOperation = 'source-over'; mctx.fillStyle = g; mctx.fillRect(x - r, y - r, r * 2, r * 2);
  };
  const rayon = () => Math.max(36, Math.min(w, h) * .24);
  const tracer = (e, r) => {
    const b = canvas.getBoundingClientRect();
    if (e.clientY > b.bottom || e.clientY < b.top) { dernier = null; return; }
    const p = { x: (e.clientX - b.left) * ech, y: (e.clientY - b.top) * ech };
    if (dernier) {
      const dx = p.x - dernier.x, dy = p.y - dernier.y, n = Math.min(30, Math.ceil(Math.hypot(dx, dy) / (r / 3)));
      for (let i = 1; i <= n; i++) ecarter(dernier.x + (dx * i) / n, dernier.y + (dy * i) / n, r);
    } else ecarter(p.x, p.y, r);
    dernier = p;
    if (!vu) { vu = true; indice?.classList.add('brume-indice--vu'); }
  };
  zone.addEventListener('pointermove', (e) => tracer(e, rayon()), { passive: true });
  zone.addEventListener('pointerdown', (e) => { dernier = null; tracer(e, rayon() * 1.5); dernier = null; }, { passive: true });
  zone.addEventListener('pointerleave', () => { dernier = null; });
  zone.addEventListener('pointercancel', () => { dernier = null; });
  boucle(canvas, (dt, t) => {
    if (!debut) debut = t;
    const force = .5 + .5 * Math.exp(-(t - debut) / 7);
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, w, h);
    const fond = ctx.createLinearGradient(0, 0, 0, h);
    fond.addColorStop(0, 'rgba(246,243,236,0)'); fond.addColorStop(.5, `rgba(246,243,236,${.16 * force})`); fond.addColorStop(1, `rgba(246,243,236,${.55 * force})`);
    ctx.fillStyle = fond; ctx.fillRect(0, 0, w, h);
    for (const n of nappes) {
      n.x += n.v * dt;
      if (n.x - n.r > w) n.x = -n.r; else if (n.x + n.r < 0) n.x = w + n.r;
      const y = n.y + Math.sin(t * .25 + n.p) * 8 * ech, a = n.a * force * (.8 + .2 * Math.sin(t * .4 + n.p));
      const g = ctx.createRadialGradient(n.x, y, 0, n.x, y, n.r);
      g.addColorStop(0, `rgba(251,250,247,${a})`); g.addColorStop(.6, `rgba(248,246,241,${a * .45})`); g.addColorStop(1, 'rgba(246,243,236,0)');
      ctx.fillStyle = g; ctx.fillRect(n.x - n.r, y - n.r, n.r * 2, n.r * 2);
    }
    /* La brume revient : le masque s'efface par petits pas (assez grands pour ne pas bloquer sur 8 bits). */
    reste += dt;
    if (reste > .1) { mctx.globalCompositeOperation = 'destination-out'; mctx.fillStyle = `rgba(0,0,0,${Math.min(.5, reste * .5)})`; mctx.fillRect(0, 0, w, h); reste = 0; }
    ctx.globalCompositeOperation = 'destination-out'; ctx.drawImage(masque, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
  });
}

/* ——— Mer de nuages : les bancs se posent à l'ouverture, puis s'écartent et montent au défilement ——— */
const bancs = () => ({ fond: $('.banc--fond'), milieu: $('.banc--milieu'), avant: $('.banc--avant') });
/* Valeurs finales explicites, x et y compris : GSAP lit l'état de départ CSS (translate en %) en pixels. */
const FINAL = { fond: { x: 0, y: 0, xPercent: 0, yPercent: 0, scale: 1 }, milieu: { x: 0, y: 0, xPercent: 0, yPercent: 0, scale: 1 }, avant: { x: 0, y: 0, xPercent: 0, yPercent: 0, scale: 1 } };
const DEPART = { fond: { x: 0, y: 0, xPercent: -6, yPercent: -38, scale: 1.25 }, milieu: { x: 0, y: 0, xPercent: 8, yPercent: -46, scale: 1.3 }, avant: { x: 0, y: 0, xPercent: 0, yPercent: -40, scale: 1.3 } };
function nuages() {
  if (!gsap || !ST) return;
  $$('[data-nuages]').forEach((zone) => {
    const section = zone.closest('section') || zone.parentElement;
    const b = { fond: $('.banc-couche--fond', zone), milieu: $('.banc-couche--milieu', zone), avant: $('.banc-couche--avant', zone) };
    const tl = gsap.timeline({ scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: .6, invalidateOnRefresh: true } });
    if (b.fond) tl.to(b.fond, { xPercent: -10, yPercent: -18, ease: 'none' }, 0);
    if (b.milieu) tl.to(b.milieu, { xPercent: 12, yPercent: -26, ease: 'none' }, 0);
    if (b.avant) tl.to(b.avant, { xPercent: -6, yPercent: -40, ease: 'none' }, 0);
    const photo = $('.ouv-photo', section);
    if (photo) tl.to(photo, { yPercent: 14, ease: 'none' }, 0);
  });
}
function nuagesSePosent(duree = 1.5) {
  const b = bancs();
  if (!gsap || !b.avant) return;
  gsap.to(b.fond, { ...FINAL.fond, duration: duree, ease: 'power3.out' });
  gsap.to(b.milieu, { ...FINAL.milieu, duration: duree * 1.05, ease: 'power3.out' });
  gsap.to(b.avant, { ...FINAL.avant, duration: duree * .95, ease: 'power3.out' });
}

/* ——— Médaillon de l'ouverture : posé sur la limite photo et nuages, toujours au-dessus du texte de droite ——— */
function placerMedaillon() {
  const m = $('.medaillon--ouv'), photo = $('.ouv-photo'), cote = $('.ouv-cote'), ouv = $('.ouv');
  if (!m || !photo || !cote || !ouv) return;
  const poser = () => {
    if (window.matchMedia('(max-width: 760px)').matches) { m.style.removeProperty('--m-dy'); return; }
    const o = ouv.getBoundingClientRect(), p = photo.getBoundingClientRect(), t = cote.getBoundingClientRect(), h = m.offsetHeight;
    /* Décalage par transform (pas de saut de mise en page compté dans le CLS). */
    const base = m.offsetTop;
    const haut = Math.max(0, Math.min(p.bottom - o.top - h * .62, t.top - o.top - h - 18));
    m.style.setProperty('--m-dy', Math.round(haut - base) + 'px');
  };
  poser();
  new ResizeObserver(poser).observe(ouv);
}

/* ——— Dérive lente des bancs de nuages après l'ouverture (boucle arrêtée hors de l'écran) ——— */
function deriveNuages() {
  if (!gsap) return;
  $$('[data-nuages]').forEach((zone) => {
    const imgs = $$('.banc', zone);
    let actif = false;
    quand('pret', () => setTimeout(() => { actif = true; }, 2300));
    setTimeout(() => { actif = true; }, 3200);
    boucle(zone, (dt, t) => {
      if (!actif) return;
      imgs.forEach((im, i) => gsap.set(im, { x: Math.sin(t * (.11 + i * .04) + i * 1.7) * (26 + i * 14) }));
    });
  });
}

/* ——— Médaillon : l'anneau de texte tourne doucement, plus vite selon la vitesse de défilement ——— */
function medaillons() {
  $$('.medaillon').forEach((m) => {
    const anneau = $('.medaillon-anneau', m);
    if (!anneau) return;
    let angle = 0, vitesse = 0, elan = 0, dernier = window.scrollY;
    const cloche = $('[data-cloche]', m);
    cloche?.addEventListener('click', () => {
      elan = 720; sonner();
      m.classList.remove('medaillon--sonne'); void m.offsetWidth; m.classList.add('medaillon--sonne');
    });
    boucle(m, (dt) => {
      const y = window.scrollY; const v = Math.min(400, Math.abs(y - dernier) / Math.max(dt, .001) / 10); dernier = y;
      vitesse += (v - vitesse) * Math.min(1, dt * 4);
      elan *= Math.exp(-dt * 1.8);
      angle = (angle + dt * (8 + vitesse + elan)) % 360;
      anneau.style.transform = `rotate(${angle.toFixed(2)}deg)`;
    });
  });
}

/* ——— Cloche de la vache : son synthétisé au clic (quelques partiels de cloche de pâturage et le coup du battant, aucun fichier) ——— */
let audio = null;
function sonner() {
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    if (audio.state === 'suspended') audio.resume();
    const sortie = audio.createGain(); sortie.gain.value = .28; sortie.connect(audio.destination);
    const coup = (t, force) => {
      [[1, 1, 1.7], [1.51, .55, 1.2], [2.13, .38, .85], [2.76, .24, .6], [3.92, .14, .35]].forEach(([r, a, d]) => {
        const o = audio.createOscillator(), g = audio.createGain();
        o.type = 'sine'; o.frequency.value = 392 * r * (1 + (Math.random() - .5) * .006);
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(a * force, t + .005); g.gain.exponentialRampToValueAtTime(.0001, t + d);
        o.connect(g).connect(sortie); o.start(t); o.stop(t + d + .05);
      });
      const n = audio.createBuffer(1, Math.round(audio.sampleRate * .03), audio.sampleRate), donnees = n.getChannelData(0);
      for (let i = 0; i < donnees.length; i++) donnees[i] = (Math.random() * 2 - 1) * (1 - i / donnees.length) ** 3;
      const src = audio.createBufferSource(), f = audio.createBiquadFilter(), g = audio.createGain();
      src.buffer = n; f.type = 'bandpass'; f.frequency.value = 2400; f.Q.value = 1.2; g.gain.value = .45 * force;
      src.connect(f).connect(g).connect(sortie); src.start(t);
    };
    const t0 = audio.currentTime + .01;
    coup(t0, 1); coup(t0 + .19, .55); coup(t0 + .37, .3);
  } catch (e) { /* pas de son possible : le geste reste visuel */ }
}

/* ——— Assiettes : la rangée glisse à l'horizontale pendant que la section traverse l'écran ——— */
function assiettes() {
  if (!gsap || !ST) return;
  $$('[data-assiettes]').forEach((zone) => {
    const rang = $('.assiettes-rang', zone);
    if (!rang) return;
    gsap.fromTo(rang, { x: () => 0 }, {
      x: () => -Math.min(rang.scrollWidth - zone.clientWidth, window.innerWidth * .55),
      ease: 'none',
      scrollTrigger: { trigger: zone, start: 'top bottom', end: 'bottom top', scrub: .5, invalidateOnRefresh: true },
    });
    $$('.assiette-media', zone).forEach((a, i) => gsap.fromTo(a, { rotate: -6 + (i % 3) * 4 }, { rotate: 6 - (i % 3) * 4, ease: 'none', scrollTrigger: { trigger: zone, start: 'top bottom', end: 'bottom top', scrub: .8 } }));
  });
}

/* ——— Chemin d'accès : le chemin se trace de la station à l'auberge, le marcheur avance dessus ——— */
function cheminAcces() {
  const NS = 'http://www.w3.org/2000/svg';
  $$('[data-chemin-acces]').forEach((zone) => {
    const svg = $('svg', zone), chemin = $('[data-chemin]', zone), marcheur = $('[data-marcheur]', zone);
    if (!svg || !chemin || !marcheur) return;
    const L = chemin.getTotalLength(), N = 120;
    /* Points du chemin calculés une fois (pas de getPointAtLength pendant le geste ou le défilement). */
    const points = Array.from({ length: N + 1 }, (_, i) => chemin.getPointAtLength((L * i) / N));
    const trace = chemin.cloneNode(); trace.removeAttribute('data-chemin'); trace.removeAttribute('data-fx-trait'); trace.classList.add('plan-trace');
    trace.style.cssText = `stroke-dasharray:${L};stroke-dashoffset:${L}`;
    chemin.after(trace);
    const etapes = $$('[data-etape]', zone), seuils = etapes.map((e) => +e.dataset.seuil);
    const texte = $('[data-etape-texte]', zone);
    const reperes = seuils.map((s) => {
      if (s <= 0 || s >= 1) return null;
      const q = points[Math.round(s * N)], c = document.createElementNS(NS, 'circle');
      c.setAttribute('class', 'plan-repere'); c.setAttribute('r', '8'); c.setAttribute('cx', q.x.toFixed(1)); c.setAttribute('cy', q.y.toFixed(1));
      marcheur.before(c); return c;
    });
    let p = 0, ici = -1, libre = true, glisse = false, tween = null, aller = null;
    const poser = (v) => {
      p = Math.max(0, Math.min(1, v));
      const f = p * N, i = Math.min(N - 1, Math.floor(f)), r = f - i, a = points[i], b = points[i + 1];
      marcheur.setAttribute('transform', `translate(${(a.x + (b.x - a.x) * r).toFixed(1)} ${(a.y + (b.y - a.y) * r).toFixed(1)})`);
      trace.style.strokeDashoffset = String(L * (1 - p));
      let k = 0;
      seuils.forEach((s, j) => { if (p >= s - 0.004) k = j; });
      etapes.forEach((e, j) => e.classList.toggle('plan-etape--faite', j <= k));
      reperes.forEach((c, j) => c && c.classList.toggle('plan-repere--allume', j <= k));
      marcheur.setAttribute('aria-valuenow', String(Math.round(p * 100)));
      if (k !== ici) {
        ici = k;
        etapes.forEach((e, j) => e.classList.toggle('plan-etape--ici', j === k));
        if (texte) texte.replaceChildren(Object.assign(document.createElement('strong'), { textContent: `${etapes[k].dataset.titre} · ` }), etapes[k].dataset.texte);
        marcheur.setAttribute('aria-valuetext', etapes[k].dataset.titre);
        zone.classList.toggle('plan--arrive', k === etapes.length - 1);
      }
    };
    /* Le défilement fait monter le randonneur, jusqu'au premier geste : ensuite, c'est la main qui décide. */
    if (gsap && ST) {
      const o = { p: 0 };
      tween = gsap.to(o, { p: 1, ease: 'none', onUpdate: () => { if (libre) poser(o.p); }, scrollTrigger: { trigger: zone, start: 'top 85%', end: 'bottom 45%', scrub: 0.6 } });
    }
    const prendre = () => {
      aller?.kill?.();
      if (!libre) return;
      libre = false; zone.classList.add('plan--manipule');
      if (tween) { tween.scrollTrigger?.kill(); tween.kill(); tween = null; }
    };
    const glisserVers = (v) => {
      if (!gsap) { poser(v); return; }
      const o = { p };
      aller = gsap.to(o, { p: v, duration: 0.5 + Math.abs(v - p) * 1.2, ease: 'power2.inOut', onUpdate: () => poser(o.p) });
    };
    const versSvg = (e) => { const m = svg.getScreenCTM(); if (!m) return null; const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; return pt.matrixTransform(m.inverse()); };
    const proche = (q) => {
      let best = 0, d = Infinity;
      for (let i = 0; i <= N; i++) { const dd = (points[i].x - q.x) ** 2 + (points[i].y - q.y) ** 2; if (dd < d) { d = dd; best = i; } }
      return { v: best / N, d: Math.sqrt(d) };
    };
    marcheur.addEventListener('pointerdown', (e) => { prendre(); glisse = true; zone.classList.add('plan--glisse'); try { marcheur.setPointerCapture(e.pointerId); } catch (x) { /* capture refusée : le geste continue sans */ } e.preventDefault(); });
    marcheur.addEventListener('pointermove', (e) => { if (!glisse) return; const q = versSvg(e); if (q) poser(proche(q).v); });
    const lacher = () => { glisse = false; zone.classList.remove('plan--glisse'); };
    marcheur.addEventListener('pointerup', lacher);
    marcheur.addEventListener('pointercancel', lacher);
    svg.addEventListener('click', (e) => {
      if (e.target.closest('[data-marcheur]')) return;
      const q = versSvg(e); if (!q) return;
      const r = proche(q);
      if (r.d < 70) { prendre(); glisserVers(r.v); }
    });
    marcheur.addEventListener('keydown', (e) => {
      const pas = { ArrowRight: 0.05, ArrowUp: 0.05, ArrowLeft: -0.05, ArrowDown: -0.05, PageUp: 0.2, PageDown: -0.2 };
      let v = null;
      if (e.key in pas) v = p + pas[e.key]; else if (e.key === 'Home') v = 0; else if (e.key === 'End') v = 1;
      if (v === null) return;
      e.preventDefault(); prendre(); poser(v);
    });
    etapes.forEach((e) => $('button', e)?.addEventListener('click', () => { prendre(); glisserVers(+e.dataset.seuil); }));
    poser(0);
    /* Le halo n'invite au geste qu'une fois le plan à l'écran (trois pulsations, pas de boucle). */
    new IntersectionObserver((es, io) => es.forEach((en) => { if (en.isIntersecting) { zone.classList.add('plan--visible'); io.disconnect(); } }), { threshold: 0.5 }).observe(zone);
  });
}

/* ——— Séjours : dates passées retirées au jour réel, les trois prochaines gardées, compte à rebours ——— */
function prochainesDates() {
  const auj = new Date(); auj.setHours(0, 0, 0, 0);
  const lire = (v) => (v ? new Date(v.length === 10 ? `${v}T00:00` : v) : null);
  $$('[data-prochaines]').forEach((grille) => {
    const cartes = $$('.carte-sejour', grille);
    let visibles = 0;
    cartes.forEach((c) => {
      const fin = lire(c.dataset.fin || c.dataset.debut);
      const passe = fin && fin < auj;
      const garder = !passe && visibles < 3;
      c.hidden = !garder; if (garder) visibles++;
    });
  });
  /* Bande du jour : le prochain départ daté et le délai en jours. */
  const depart = $('[data-jour-depart]');
  if (depart) {
    const prochaine = $$('[data-prochaines] .carte-sejour').find((c) => !c.hidden && c.dataset.debut);
    if (!prochaine) { depart.hidden = true; return; }
    const d = lire(prochaine.dataset.debut); d.setHours(0, 0, 0, 0);
    const n = Math.round((d - auj) / 86400000);
    const date = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long' }).format(d).replace(/^1 /, '1er ');
    $('[data-jour-titre]', depart).textContent = $('h3', prochaine).textContent;
    $('[data-jour-quand]', depart).textContent = n <= 0 ? 'en cours' : `le ${date}, ${n === 1 ? 'demain' : `dans ${n}\u00a0jours`}`;
    const lien = $('[data-jour-lien]', depart), a = $('.carte-sejour-lien a', prochaine);
    if (lien && a) lien.href = a.getAttribute('href');
  }
}

/* ——— La table : l'éventail de trois assiettes s'ouvre à l'arrivée, puis s'écarte au défilement ——— */
const EV = [{ rotate: -4, x: 0, y: 0 }, { rotate: -14, x: '-6%', y: '4%' }, { rotate: 12, x: '6%', y: '2%' }];
function eventailDepart() { return $$('.eventail-assiette'); }
function eventail() {
  const ev = $('[data-eventail]');
  if (!ev || !gsap || !ST) return;
  const a = eventailDepart();
  gsap.timeline({ scrollTrigger: { trigger: ev, start: 'top top+=80', end: 'bottom top', scrub: .6 } })
    .to(a[1], { xPercent: -10, rotate: '-=8', ease: 'none' }, 0)
    .to(a[2], { xPercent: 10, rotate: '+=8', ease: 'none' }, 0)
    .to(a[0], { yPercent: -8, ease: 'none' }, 0);
}
function ouvrirEventail(tl, t = 0) {
  const a = eventailDepart();
  if (!a.length || !gsap) return;
  const cible = (i) => ({ rotate: EV[i].rotate, x: 0, y: 0, xPercent: 0, yPercent: 0, scale: 1, opacity: 1 });
  a.forEach((el, i) => {
    const d = { rotate: 0, x: 0, y: 0, xPercent: i === 1 ? 40 : i === 2 ? -40 : 0, yPercent: i === 0 ? 18 : -10, scale: .86, opacity: 1 };
    if (tl) tl.fromTo(el, d, { ...cible(i), duration: .9, ease: 'back.out(1.4)' }, t + i * .06);
    else gsap.fromTo(el, d, { ...cible(i), duration: .9, ease: 'back.out(1.4)', delay: t + i * .06 });
  });
}

/* ——— Dormir : les volets verts de la fenêtre s'ouvrent, et s'ouvrent encore au défilement ——— */
function ouvrirVolets(tl, t = 0) {
  const g = $('.volet--g'), d = $('.volet--d');
  if (!g || !gsap) return;
  if (tl) tl.fromTo(g, { rotateY: 0 }, { rotateY: -82, duration: 1, ease: 'power3.inOut' }, t).fromTo(d, { rotateY: 0 }, { rotateY: 82, duration: 1, ease: 'power3.inOut' }, t + .05);
  else { gsap.fromTo(g, { rotateY: 0 }, { rotateY: -82, duration: 1.1, ease: 'power3.inOut', delay: t }); gsap.fromTo(d, { rotateY: 0 }, { rotateY: 82, duration: 1.1, ease: 'power3.inOut', delay: t + .05 }); }
}
function volets() {
  const f = $('[data-volets]');
  if (!f || !gsap || !ST) return;
  gsap.timeline({ scrollTrigger: { trigger: f, start: 'top top+=60', end: 'bottom top', scrub: .5 } })
    .to('.volet--g', { rotateY: -100, ease: 'none' }, 0).to('.volet--d', { rotateY: 100, ease: 'none' }, 0)
    .to('.fenetre-media img', { scale: 1.08, ease: 'none' }, 0);
}

/* ——— Séjours : la grande date roule jusqu'à la prochaine date réelle ——— */
function grandeDate() {
  const gd = $('[data-grande-date]');
  if (!gd) return null;
  const auj = new Date(); auj.setHours(0, 0, 0, 0);
  const lis = $$('.agd__date[data-debut]');
  const prochaine = lis.map((li) => ({ li, d: new Date(li.dataset.debut.length === 10 ? li.dataset.debut + 'T00:00' : li.dataset.debut), f: li.dataset.fin ? new Date(li.dataset.fin.length === 10 ? li.dataset.fin + 'T23:59' : li.dataset.fin) : null }))
    .filter((x) => (x.f || x.d) >= auj).sort((a, b) => a.d - b.d)[0];
  if (prochaine) {
    const [j, m] = [prochaine.d.getDate(), prochaine.d.getMonth() + 1].map((n) => String(n).padStart(2, '0'));
    const c = $$('.gd-chiffres', gd); c[0].dataset.gd = j; c[1].dataset.gd = m; c[0].textContent = j; c[1].textContent = m;
    const t = $('[data-prochaine-titre]');
    const prix = prochaine.li.querySelector('.agd__prix');
    if (t) t.innerHTML = `${prochaine.li.querySelector('.agd__titre').textContent} · <span data-prix>${prix ? prix.textContent.trim() : ''}</span>`;
  }
  return $$('.gd-chiffres', gd);
}
function roulerDate(tl, t = 0) {
  const c = $$('.gd-chiffres');
  if (!c.length || !gsap) return;
  c.forEach((el, i) => {
    const fin = el.dataset.gd; const o = { n: 0 };
    const maj = () => { el.textContent = String(Math.round(o.n)).padStart(2, '0'); };
    const tw = { n: +fin, duration: 1, ease: 'power2.out', onUpdate: maj, onComplete: () => { el.textContent = fin; } };
    if (tl) tl.fromTo(o, { n: 0 }, tw, t + i * .12); else gsap.fromTo(o, { n: 0 }, { ...tw, delay: t + i * .12 });
  });
}

/* ——— Agenda : module de la bibliothèque, branché sur le formulaire de demande ——— */
async function agenda() {
  const root = $('.agd[data-module="agenda-des-dates"]');
  if (!root) return;
  try {
    await initAgenda(root, { fuseau: 'Europe/Paris', textes: { tous: 'Toutes', reserver: 'Réserver', ajouter: 'Ajouter à mon agenda', prochaine: (t, q) => `Prochaine date\u00a0: ${t}, ${q}` } });
    if (ST) ST.refresh();
  } catch (e) { console.error(e); }
}

/* ——— Formulaires : récapitulatif en direct, date reçue d'un lien de l'agenda ——— */
const fmtDate = (v) => (v ? new Intl.DateTimeFormat('fr-FR', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(v + 'T12:00')) : '—');
function recapSejour() {
  const f = $('[data-sejour]'), r = $('[data-recap-sejour]');
  if (!f || !r) return;
  const q = new URLSearchParams(location.search);
  const d = q.get('date');
  if (d && /^\d{4}-\d{2}-\d{2}/.test(d)) f.arrivee.value = d.slice(0, 10);
  const maj = () => {
    const a = f.arrivee.value, b = f.depart.value, n = f.personnes.value;
    const plein = a || b || n;
    $('[data-recap-vide]', r).hidden = !!plein; $('[data-recap-plein]', r).hidden = !plein;
    $('[data-recap="arrivee"]', r).textContent = fmtDate(a);
    $('[data-recap="depart"]', r).textContent = fmtDate(b);
    const nuits = a && b ? Math.round((new Date(b) - new Date(a)) / 86400000) : null;
    $('[data-recap="nuits"]', r).textContent = nuits > 0 ? String(nuits) : '—';
    $('[data-recap="personnes"]', r).textContent = n ? (+n < 2 ? `${n} (2 au minimum)` : n) : '—';
    $('[data-recap="couchage"]', r).textContent = f.couchage.value;
  };
  if (f.depart && f.arrivee) f.arrivee.addEventListener('change', () => { if (f.arrivee.value) f.depart.min = f.arrivee.value; });
  f.addEventListener('input', maj); f.addEventListener('change', maj); maj();
}
function recapDevis() {
  const f = $('[data-devis]'), r = $('[data-recap-devis]');
  if (!f || !r) return;
  const maj = () => {
    const o = f.occasion; $('[data-recap="occasion"]', r).textContent = o.value ? o.options[o.selectedIndex].text : '—';
    $('[data-recap="date"]', r).textContent = fmtDate(f.date.value);
    $('[data-recap="personnes"]', r).textContent = f.personnes.value || '—';
    const opts = $$('input[name="options"]:checked', f).map((x) => x.value);
    $('[data-recap="options"]', r).textContent = opts.length ? opts.join(', ') : '—';
    $('[data-recap-privatisation]', r).hidden = !(+f.personnes.value >= 35);
  };
  f.addEventListener('input', maj); f.addEventListener('change', maj); maj();
}

/* ——— Ouvertures des pages : lignes du titre et blocs qui arrivent ——— */
const lignes = () => $$('.ouv-ligne');
const blocs = () => $$('.ouv-anime');
function arriveeOuverture(debut = .15) {
  if (!gsap) return;
  gsap.fromTo(lignes(), { yPercent: 135, y: 0 }, { yPercent: 0, y: 0, duration: .9, stagger: .1, ease: 'power3.out', delay: debut });
  gsap.fromTo(blocs(), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .7, stagger: .08, ease: 'power2.out', delay: debut + .25 });
}

demarrer({
  preparer() {
    saisons();
    placerMedaillon();
    statut();
    prochainesDates();
    neige();
    brume();
    medaillons();
    nuages();
    deriveNuages();
    assiettes();
    eventail();
    volets();
    grandeDate();
    recapSejour();
    recapDevis();
    agenda();
    quand('pret', () => cheminAcces());
  },
  /* Intro (environ 2,1 s) : le médaillon apparaît sur la neige, glisse jusqu'à l'ouverture et le panneau s'ouvre
     en cercle depuis lui ; la mer de nuages se pose et le titre monte, lancés hors de la timeline. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.ouverture-medaillon', { scale: .82, opacity: 0 }, { scale: 1, opacity: 1, duration: .45 }, 0)
      .fromTo('.ouverture-nom, .ouverture-ligne', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: .4, stagger: .08 }, .1)
      .to('.ouverture-nom, .ouverture-ligne', { opacity: 0, duration: .25 }, .62);
    versObjet(tl, { a: .72, duree: .5, ouverture: .8 });
    /* La mer de nuages se pose et le titre monte dans la même timeline (fin vers 2,2 s) : un clic accélère tout. */
    const b = bancs();
    if (b.avant) {
      tl.fromTo(b.fond, DEPART.fond, { ...FINAL.fond, duration: 1.05, ease: 'power3.out', immediateRender: true }, 1.0)
        .fromTo(b.milieu, DEPART.milieu, { ...FINAL.milieu, duration: 1.1, ease: 'power3.out', immediateRender: true }, 1.0)
        .fromTo(b.avant, DEPART.avant, { ...FINAL.avant, duration: 1.0, ease: 'power3.out', immediateRender: true }, 1.05);
    }
    tl.fromTo(lignes(), { yPercent: 135, y: 0 }, { yPercent: 0, y: 0, duration: .8, stagger: .1, ease: 'power3.out' }, 1.3)
      .fromTo(blocs(), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .6, stagger: .08, ease: 'power2.out' }, 1.45);
    ouvrirEventail(tl, 1.25);
    ouvrirVolets(tl, 1.3);
    roulerDate(tl, 1.3);
    return tl;
  },
  etatFinal() {
    if (!gsap) return;
    gsap.set(lignes(), { yPercent: 0, y: 0 });
    gsap.set(blocs(), { opacity: 1, y: 0 });
    const b = bancs();
    if (b.avant) { gsap.set(b.fond, FINAL.fond); gsap.set(b.milieu, FINAL.milieu); gsap.set(b.avant, FINAL.avant); }
    eventailDepart().forEach((el, i) => gsap.set(el, { rotate: EV[i].rotate, x: 0, y: 0, xPercent: 0, yPercent: 0, scale: 1, opacity: 1 }));
    gsap.set('.volet--g', { rotateY: -82 }); gsap.set('.volet--d', { rotateY: 82 });
    $$('.gd-chiffres').forEach((el) => { el.textContent = el.dataset.gd; });
  },
  arrivee() {
    arriveeOuverture(.15);
    ouvrirEventail(null, .2);
    ouvrirVolets(null, .25);
    roulerDate(null, .2);
  },
});
