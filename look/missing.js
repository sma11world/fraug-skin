// One fraug got out. He hides on every page. Press him and he leaves. There is no prize.
(function () {
  const spot = document.querySelector('.hide'); if (!spot) return;
  const PAGES = ['pictures', 'all', 'make', 'happened'], KEY = 'fraug-seen'; let seen = [];
  try { seen = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) {}
  seen = PAGES.filter(p => seen.includes(p));
  const him = document.createElement('button'), says = document.createElement('p'); him.type = 'button'; him.setAttribute('aria-label', 'A frog, hiding'); says.setAttribute('aria-live', 'polite'); spot.append(him, says);
  him.onclick = () => {
    if (!seen.includes(spot.dataset.page)) seen.push(spot.dataset.page);
    try { localStorage.setItem(KEY, JSON.stringify(seen)); } catch (e) {}
    spot.classList.add('down');
    says.textContent = seen.length < PAGES.length ? spot.dataset.say + ' (' + seen.length + ' of ' + PAGES.length + ')' : 'That\u2019s all four. He still thinks you didn\u2019t see him. There is no prize.';
    setTimeout(() => { spot.classList.remove('down'); says.textContent = ''; }, 6000);
  };
})();
