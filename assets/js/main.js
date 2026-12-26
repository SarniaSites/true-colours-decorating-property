// Site interactions. Small on purpose: nothing here runs on every scroll frame except the header check.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* header */
const header = $('[data-header]'), bar = $('[data-actionbar]'), menu = $('[data-menu]'), opener = $('[data-menu-open]');
let last = scrollY, queued = false;
const onScroll = () => {
  queued = false; const y = scrollY, open = menu?.classList.contains('is-open');
  header?.classList.toggle('is-solid', y > 40);
  if (!open) header?.classList.toggle('is-hidden', y > 500 && y > last + 4 ? true : y < last - 4 || y < 500 ? false : header.classList.contains('is-hidden'));
  bar?.classList.toggle('is-shown', y > 400); last = y;
};
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true }); onScroll();

/* menu */
const setMenu = (open) => { if (!menu) return; menu.classList.toggle('is-open', open); menu.inert = !open; opener?.setAttribute('aria-expanded', String(open)); document.documentElement.style.overflow = open ? 'hidden' : ''; if (open) $('a,button', menu)?.focus({ preventScroll: true }); else opener?.focus({ preventScroll: true }); };
if (menu) { menu.inert = true; opener?.addEventListener('click', () => setMenu(!menu.classList.contains('is-open'))); $('[data-menu-close]')?.addEventListener('click', () => setMenu(false)); addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('is-open')) setMenu(false); }); addEventListener('pagehide', () => { menu.classList.remove('is-open'); document.documentElement.style.overflow = ''; }); }

/* reveals, once each. Children of [data-stagger] get their delay from their place in the row */
$$('[data-stagger]').forEach((p) => [...p.children].forEach((c, i) => c.style.setProperty('--i', i % 6)));
$$('[data-lines]').forEach((h) => $$('.ln', h).forEach((l, i) => l.firstElementChild?.style.setProperty('--i', i)));
const items = $$('[data-lines],[data-rise],[data-wipe],[data-draw]').filter((el) => !el.closest('[data-rail]'));
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -7% 0px' });
items.forEach((el) => io.observe(el));
// a wipe starts fully clipped, which some browsers count as "not on screen": watch its parent instead
items.filter((el) => el.hasAttribute('data-wipe')).forEach((el) => { io.unobserve(el); new IntersectionObserver((es, o) => { if (es.some((e) => e.isIntersecting)) { el.classList.add('in'); o.disconnect(); } }, { rootMargin: '0px 0px -7% 0px' }).observe(el.parentElement); });

// inside a rail, show the whole row at once: cards off to the side would otherwise stay hidden until swiped to
$$('[data-rail]').forEach((r) => new IntersectionObserver((es, o) => { if (es.some((e) => e.isIntersecting)) { $$('[data-rise],[data-wipe],[data-draw]', r).forEach((el) => el.classList.add('in')); o.disconnect(); } }, { rootMargin: '0px 0px -7% 0px' }).observe(r));

/* rails: arrows and mouse drag. Touch already works */
$$('[data-rail]').forEach((rail) => {
  const n = rail.dataset.rail, prev = $(`[data-rail-prev="${n}"]`), next = $(`[data-rail-next="${n}"]`), step = () => (rail.children[1]?.offsetLeft ?? 316) - (rail.children[0]?.offsetLeft ?? 0);
  const update = () => { const max = rail.scrollWidth - rail.clientWidth; if (prev) prev.disabled = rail.scrollLeft < 4; if (next) next.disabled = rail.scrollLeft > max - 4; };
  const go = (d) => rail.scrollBy({ left: d * step(), behavior: still ? 'auto' : 'smooth' });
  prev?.addEventListener('click', () => go(-1)); next?.addEventListener('click', () => go(1));
  rail.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true }); addEventListener('resize', update); update();
  let down = false, x0 = 0, l0 = 0;
  rail.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse' && !e.button) { down = true; x0 = e.clientX; l0 = rail.scrollLeft; } });
  addEventListener('pointermove', (e) => { if (down && (rail.classList.contains('is-dragging') || Math.abs(e.clientX - x0) > 6)) { rail.classList.add('is-dragging'); rail.scrollLeft = l0 - (e.clientX - x0); } });
  addEventListener('pointerup', () => { if (!down) return; down = false; if (!rail.classList.contains('is-dragging')) return; rail.classList.remove('is-dragging'); const block = (ev) => { ev.preventDefault(); ev.stopPropagation(); }; rail.addEventListener('click', block, { capture: true, once: true }); setTimeout(() => rail.removeEventListener('click', block, { capture: true }), 60); });
  $$('img', rail).forEach((i) => (i.draggable = false));
});

/* map: <div data-map="https://maps.google.com/maps?q=...&output=embed" data-map-title="Map showing ..."> loads when nearly on screen */
$$('[data-map]').forEach((m) => new IntersectionObserver((es, o) => { if (!es.some((e) => e.isIntersecting)) return; o.disconnect(); const f = document.createElement('iframe'); f.title = m.dataset.mapTitle; f.src = m.dataset.map; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade'; f.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0'; m.append(f); }, { rootMargin: '300px' }).observe(m));

/* forms: check in place, then a sending state */
$$('[data-form]').forEach((form) => {
  form.noValidate = true;
  const check = (i) => { const v = i.value.trim(); let ok = !(i.required && !v); if (ok && i.type === 'email' && v) ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); if (ok && i.type === 'tel' && v) ok = v.replace(/\D/g, '').length >= 6; i.closest('.field')?.classList.toggle('is-invalid', !ok); i.setAttribute('aria-invalid', String(!ok)); return ok; };
  const inputs = $$('.field input, .field textarea, .field select', form);
  inputs.forEach((i) => { i.addEventListener('blur', () => i.value && check(i)); i.addEventListener('input', () => i.getAttribute('aria-invalid') === 'true' && check(i)); });
  form.addEventListener('submit', (e) => { const bad = inputs.filter((i) => !check(i)); if (bad.length) { e.preventDefault(); bad[0].focus(); return; } if ('off' in form.dataset) { e.preventDefault(); $('[data-off-note]', form).hidden = false; return; } const b = $('[data-submit]', form); if (b) { b.disabled = true; b.textContent = 'Sending'; } });
});
$$('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));

/* paint the Adelphi: a range input moves the brush, the finished photo is masked to the brush edge */
$$('[data-paint]').forEach((box) => {
  const range = $('input', box), set = (v) => box.style.setProperty('--p', v);
  range.addEventListener('input', () => { cancelAnimationFrame(run); touched = true; set(range.value); });
  let run = 0, touched = false; set(range.value);
  if (still) return;
  const end = +range.value; set(4);
  new IntersectionObserver((es, o) => {
    if (!es.some((e) => e.isIntersecting)) return; o.disconnect();
    const t0 = performance.now(), step = (t) => { const k = Math.min(1, (t - t0) / 2200), e = 1 - (1 - k) ** 3; if (touched) return; set(4 + (end - 4) * e); if (k < 1) run = requestAnimationFrame(step); };
    run = requestAnimationFrame(step);
  }, { threshold: .35 }).observe(box);
});

/* services list: on a wide screen one stays open, because its photo fills the right-hand side */
$$('.ex').forEach((ex) => $$('summary', ex).forEach((s) => s.addEventListener('click', (e) => { ex.classList.add('used'); if (matchMedia('(min-width: 900px)').matches && s.parentElement.open) e.preventDefault(); })));

/* full-size photos: <button class="zoom" data-zoom="group"> */
const zooms = $$('[data-zoom]');
if (zooms.length && window.HTMLDialogElement) {
  const d = document.createElement('dialog'); d.className = 'lb'; d.setAttribute('aria-label', 'Photo');
  d.innerHTML = '<figure><img alt=""></figure><div class="tools"><button class="btn btn-line" data-p>Back</button><p aria-live="polite" style="text-align:center"></p><span style="display:flex;gap:8px"><button class="btn btn-line" data-n>Next</button><button class="btn btn-white" data-x>Close</button></span></div>';
  document.body.append(d); let set = [], at = 0;
  const show = (i) => { at = (i + set.length) % set.length; const im = $('img', set[at]), out = $('img', d); out.removeAttribute('srcset'); out.src = im.src; out.alt = im.alt; $('p', d).textContent = im.alt; };
  zooms.forEach((z) => z.addEventListener('click', () => { set = zooms.filter((q) => q.dataset.zoom === z.dataset.zoom); d.showModal(); document.documentElement.style.overflow = 'hidden'; show(set.indexOf(z)); }));
  $('[data-p]', d).onclick = () => show(at - 1); $('[data-n]', d).onclick = () => show(at + 1); $('[data-x]', d).onclick = () => d.close();
  d.addEventListener('close', () => { document.documentElement.style.overflow = ''; });
  d.addEventListener('click', (e) => { if (e.target === d || e.target.tagName === 'FIGURE') d.close(); });
  d.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });
}
