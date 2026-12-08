(() => {
  const endpoint = window.WTR_ASK;
  if (!endpoint) return;
  for (const box of document.querySelectorAll('.reader')) {
    const form = box.querySelector('.rr-form');
    const out = box.querySelector('.rr-out');
    const button = form.querySelector('button');
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const rating = Number((form.querySelector('input[name=rating]:checked') || {}).value || 0);
      const text = form.elements.text.value.trim();
      if (!rating) { out.textContent = 'Pick a star rating first.'; return; }
      if (text.length < 10) { out.textContent = 'Tell us a little more (at least a sentence).'; return; }
      button.disabled = true; out.textContent = 'Sending...';
      try {
        const res = await fetch(endpoint.replace(/\/$/, '') + '/review', {
          method: 'POST', headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ offerId: box.dataset.offer, rating, text, name: form.elements.name.value.trim(), website: form.elements.website.value }),
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.ok) { form.reset(); form.hidden = true; out.textContent = 'Thank you! Your review will appear here after a quick check.'; }
        else { out.textContent = data.error || 'Something went wrong. Please try again in a minute.'; button.disabled = false; }
      } catch { out.textContent = 'Could not send. Please try again in a minute.'; button.disabled = false; }
    });
  }
})();
