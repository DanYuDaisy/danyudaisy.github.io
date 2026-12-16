(() => {
  const tools = document.querySelector('.publication-tools');
  const search = document.getElementById('publication-search');
  const buttons = Array.from(document.querySelectorAll('[data-filter]'));
  const items = Array.from(document.querySelectorAll('.publication'));
  const count = document.getElementById('publication-count');
  const empty = document.getElementById('empty-results');
  let filter = 'all';
  function update() {
    const query = search.value.trim().toLocaleLowerCase();
    let visible = 0;
    for (const item of items) {
      const matches = (filter === 'all' || item.dataset.kind === filter) && item.textContent.toLocaleLowerCase().includes(query);
      item.hidden = !matches;
      if (matches) visible++;
    }
    count.textContent = `${visible} of ${items.length} entries`;
    empty.hidden = visible > 0;
  }
  for (const button of buttons) {
    button.addEventListener('click', () => {
      filter = button.dataset.filter;
      for (const other of buttons) other.setAttribute('aria-pressed', String(other === button));
      update();
    });
  }
  search.addEventListener('input', update);
  tools.hidden = false;
  update();
})();
