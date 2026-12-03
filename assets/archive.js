(() => {
  const table = document.getElementById('archive');
  if (!table) return;
  const body = table.tBodies[0];
  const svc = document.getElementById('f-svc');
  const v = document.getElementById('f-v');
  const apply = () => {
    for (const tr of body.rows) {
      tr.hidden = (svc.value && tr.dataset.svc !== svc.value) || (v.value && tr.dataset.v !== v.value);
    }
  };
  svc.addEventListener('change', apply);
  v.addEventListener('change', apply);
  const val = td => {
    const t = td.textContent.trim();
    const n = parseFloat(t.replace(/[$,%]/g, ''));
    return isNaN(n) ? t.toLowerCase() : n;
  };
  [...table.tHead.rows[0].cells].forEach((th, i) => {
    let dir = 1;
    th.addEventListener('click', () => {
      const rows = [...body.rows];
      rows.sort((a, b) => {
        const x = val(a.cells[i]), y = val(b.cells[i]);
        return (x > y ? 1 : x < y ? -1 : 0) * dir;
      });
      dir = -dir;
      rows.forEach(r => body.appendChild(r));
    });
  });
})();
