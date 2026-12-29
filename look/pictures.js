// The same file is in every sma11world tool. Press a picture on the page to see it big, then go back and forth.
// Without this script, every picture is a link that still works.
(function () {
  const links = [...document.querySelectorAll('.best a[data-n]')], box = document.createElement('dialog'); if (!links.length || !box.showModal) return;
  box.className = 'big'; box.innerHTML = '<img alt=""><p aria-live="polite"></p><div class="quiet press"><button type="button">back</button><button type="button">next</button><a></a><button type="button">close</button></div>';
  document.body.append(box); let now = 0;
  const [back, next, close] = box.querySelectorAll('button'), img = box.querySelector('img'), make = box.querySelector('a');
  function show(i) {
    now = (i + links.length) % links.length; const a = links[now], from = a.querySelector('img');
    img.src = from.currentSrc || from.src; img.alt = from.alt; box.querySelector('p').textContent = a.querySelector('figcaption').textContent;
    make.href = a.href; make.textContent = a.dataset.say; history.replaceState(null, '', '#' + a.dataset.n); if (!box.open) box.showModal();
  }
  links.forEach((a, i) => a.addEventListener('click', e => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; e.preventDefault(); show(i); }));
  back.onclick = () => show(now - 1); next.onclick = () => show(now + 1); close.onclick = () => box.close();
  box.onclick = e => { if (e.target === box) box.close(); };
  box.onclose = () => { history.replaceState(null, '', location.pathname + location.search); links[now].focus(); };
  box.onkeydown = e => { if (e.key === 'ArrowRight') show(now + 1); if (e.key === 'ArrowLeft') show(now - 1); };
  const start = links.findIndex(a => '#' + a.dataset.n === location.hash); if (start >= 0) show(start);
})();
