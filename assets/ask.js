(() => {
  const endpoint = window.WTR_ASK;
  if (!endpoint) return;
  for (const box of document.querySelectorAll('.ask')) {
    const form = box.querySelector('form');
    const input = form.querySelector('input');
    const button = form.querySelector('button');
    const out = box.querySelector('.ask-out');
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const q = input.value.trim();
      if (!q) return;
      button.disabled = true;
      const item = document.createElement('div');
      item.className = 'qa';
      item.innerHTML = '<div class="q"></div><div class="a">Thinking...</div>';
      item.querySelector('.q').textContent = q;
      out.prepend(item);
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ question: q, offerId: box.dataset.offer || null }),
        });
        const data = await res.json().catch(() => ({}));
        item.querySelector('.a').textContent = data.answer || data.error || 'Sorry, no answer came back. Try again in a minute.';
      } catch {
        item.querySelector('.a').textContent = 'Could not reach the wine bot. Try again in a minute.';
      } finally {
        button.disabled = false;
        input.value = '';
      }
    });
  }
})();
