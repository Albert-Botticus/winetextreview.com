/* Email signup (12/05): posts to Kit's public form endpoint. Kit then emails a confirmation link
   (double opt-in). The ticked services are stored in the Kit custom field "services". */
(function () {
  document.querySelectorAll('.signup-form').forEach(function (form) {
    var out = form.parentNode.querySelector('.signup-out');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.website.value) return; // bots fill the hidden field
      var email = form.email.value.trim();
      var svcs = Array.prototype.filter.call(form.querySelectorAll('input[name=svc]'), function (c) { return c.checked; }).map(function (c) { return c.value; });
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { out.textContent = 'Please enter a valid email address.'; form.email.focus(); return; }
      if (!svcs.length) { out.textContent = 'Pick WineText, CellarText or both.'; return; }
      var btn = form.querySelector('button'); btn.disabled = true; out.textContent = 'Signing you up...';
      var body = new FormData();
      body.append('email_address', email);
      body.append('fields[services]', svcs.join(','));
      fetch('https://app.kit.com/forms/' + form.getAttribute('data-form') + '/subscriptions', { method: 'POST', body: body, headers: { Accept: 'application/json' } })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (res) {
          if (res.ok && res.j.status === 'success') {
            form.style.display = 'none';
            out.innerHTML = '<b>Almost done.</b> Check your inbox for an email from WineText Review and click the link to confirm.';
          } else { btn.disabled = false; out.textContent = 'That didn’t go through. Please check the address and try again.'; }
        })
        .catch(function () { btn.disabled = false; out.textContent = 'That didn’t go through. Please try again in a minute.'; });
    });
  });
})();
