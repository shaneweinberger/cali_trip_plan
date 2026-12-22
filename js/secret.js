// Easter egg: tap the big 5 on the intro five times.
// The photo is stored encrypted (images/secret.bin); the right password decrypts it.
(() => {
  'use strict';
  const five = document.querySelector('.intro .big');
  if (!five || !window.crypto || !crypto.subtle) return;

  let taps = 0, timer = 0;
  five.style.cursor = 'pointer';
  five.addEventListener('click', () => {
    clearTimeout(timer);
    timer = setTimeout(() => { taps = 0; }, 1500);
    five.classList.remove('tap'); void five.offsetWidth; five.classList.add('tap');
    if (++taps >= 5) { taps = 0; open(); }
  });

  async function unlock(pw) {
    const buf = new Uint8Array(await (await fetch('images/secret.bin')).arrayBuffer());
    const salt = buf.slice(0, 16), iv = buf.slice(16, 28), data = buf.slice(28);
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 200000, hash: 'SHA-256' },
      base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, data);
    return URL.createObjectURL(new Blob([plain], { type: 'image/jpeg' }));
  }

  function open() {
    const box = document.createElement('div');
    box.className = 'secret';
    box.innerHTML = `<div class="secret-in" role="dialog" aria-modal="true" aria-label="Secret">
      <button type="button" class="secret-x" aria-label="Close">×</button>
      <form class="secret-form"><label for="secret-pw">Password</label>
        <input id="secret-pw" type="password" autocomplete="off" autocapitalize="none" spellcheck="false">
        <button type="submit">Enter</button><p class="secret-err" aria-live="polite"></p></form></div>`;
    document.body.appendChild(box);
    const form = box.querySelector('form'), input = box.querySelector('input'), err = box.querySelector('.secret-err');
    const close = () => box.remove();
    box.querySelector('.secret-x').addEventListener('click', close);
    box.addEventListener('click', e => { if (e.target === box) close(); });
    addEventListener('keydown', function esc(e) { if (e.key === 'Escape') { close(); removeEventListener('keydown', esc); } });
    form.addEventListener('submit', async e => {
      e.preventDefault();
      err.textContent = '';
      try {
        const url = await unlock(input.value.trim().toLowerCase());
        form.outerHTML = `<img class="secret-img" src="${url}" alt="">`;
      } catch {
        err.textContent = 'Nope.';
        input.select();
        form.classList.remove('shake'); void form.offsetWidth; form.classList.add('shake');
      }
    });
    setTimeout(() => input.focus(), 50);
  }
})();
