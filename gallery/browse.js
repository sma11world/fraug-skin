// Shows every fraug, a page at a time as you scroll. Press one to see it big, then go back and forth.
(function () {
  const FULL = 'https://raw.githubusercontent.com/sma11world/fraug/main/character/collections/', STEP = 60;
  const ARTISTS = { sma11world: { skins: FRAUGS, collection: 'e97a1fdf' }, '7lbs': { skins: FRAUGS_7LBS, collection: '359f7528' } };
  const EVERY = Object.values(ARTISTS).flatMap(a => a.skins), sevens = new Set(FRAUGS_7LBS), by = f => sevens.has(f) ? '7lbs' : 'sma11world';
  const full = f => CENSORED[f] ? 'censored/asset1' + f + '.webp' : FULL + ARTISTS[by(f)].collection + '/gallery/asset1' + f + '.webp';
  const bars = (f, on) => (CENSORED[f] || []).forEach(([x, y, w, h]) => { const c = document.createElement('canvas'), s = w * 1.5; c.className = 'bar'; c.dataset.shape = h / w; c.style.cssText = 'left:' + (x - s / 2) * 100 + '%;top:' + (y - s / 2) * 100 + '%;width:' + s * 100 + '%'; c.setAttribute('aria-hidden', 'true'); on.append(c); });
  const $ = id => document.getElementById(id), all = $('all'), end = $('end'); let list = EVERY, shown = 0, now = 0, artist = '';
  const picked = () => artist ? ARTISTS[artist].skins : EVERY, kinds = [...document.querySelectorAll('#artists button')];
  // The choice is in the address (?by=7lbs), so a link can open one artist's fraugs.
  function choose(name) { artist = Object.hasOwn(ARTISTS, name) ? name : ''; kinds.forEach(b => b.setAttribute('aria-pressed', b.dataset.by === artist)); history.replaceState(null, '', location.pathname + (artist ? '?by=' + artist : '')); }
  function more() {
    const part = document.createDocumentFragment();
    list.slice(shown, shown + STEP).forEach((f, i) => { const a = document.createElement('a'), img = new Image(256, 256); a.href = full(f); a.dataset.i = shown + i; img.loading = 'lazy'; img.alt = 'fraug ' + (EVERY.indexOf(f) + 1) + ' by ' + by(f); img.src = 'small/asset1' + f + '.webp'; a.append(img); bars(f, a); part.append(a); });
    shown = Math.min(list.length, shown + STEP); all.append(part);
  }
  function near() { return end.getBoundingClientRect().top < innerHeight + 900; }
  function fill() { while (shown < list.length && near()) more(); }
  function start(l) { list = l; shown = 0; all.textContent = ''; $('count').textContent = l.length.toLocaleString('en') + (l.length === 1 ? ' fraug' : ' fraugs'); $('none').hidden = l.length > 0; fill(); }
  $('shuffle').onclick = () => { const l = picked().slice(); for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } $('q').value = ''; start(l); };
  $('q').oninput = () => { const q = $('q').value.trim().toLowerCase().replace(/^asset1/, ''); if (q && artist) choose(''); start(q ? EVERY.filter(f => f.startsWith(q)) : picked()); }; // a code is looked up among everyone's
  kinds.forEach(b => { b.onclick = () => { choose(b.dataset.by); $('q').value = ''; start(picked()); }; });
  addEventListener('scroll', fill, { passive: true }); addEventListener('resize', fill);
  const box = document.createElement('dialog');
  if (box.showModal) {
    box.className = 'big'; box.innerHTML = '<div class="pic"><img alt=""></div><p aria-live="polite"></p><div class="quiet press"><button type="button">back</button><button type="button">next</button><a>open full size</a><button type="button">close</button></div>'; document.body.append(box);
    const [back, next, close] = box.querySelectorAll('button'), img = box.querySelector('img'), pic = box.querySelector('.pic');
    const show = i => { now = (i + list.length) % list.length; const f = list[now]; img.src = 'small/asset1' + f + '.webp'; const big = new Image(); big.onload = () => { if (list[now] === f) img.src = big.src; }; big.src = full(f); pic.querySelectorAll('.bar').forEach(c => c.remove()); bars(f, pic); img.alt = 'fraug ' + (EVERY.indexOf(f) + 1) + ' by ' + by(f); box.querySelector('p').replaceChildren(fact(f), document.createElement('br'), 'asset1' + f + ', by ' + by(f)); box.querySelector('a').href = full(f); if (!box.open) box.showModal(); };
    all.onclick = e => { const a = e.target.closest('a'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; e.preventDefault(); show(+a.dataset.i); };
    back.onclick = () => show(now - 1); next.onclick = () => show(now + 1); close.onclick = () => box.close(); box.onclick = e => { if (e.target === box) box.close(); };
    box.onkeydown = e => { if (e.key === 'ArrowRight') show(now + 1); if (e.key === 'ArrowLeft') show(now - 1); };
    box.onclose = () => { const a = all.children[now]; if (a) a.focus(); };
  }
  choose(new URLSearchParams(location.search).get('by') || ''); start(picked());
})();
