const params = new URLSearchParams(location.search);
const kind = params.get('category') === 'notes' ? 'notes' : 'papers';
document.querySelector(`.categories a[data-kind="${kind}"]`).setAttribute('aria-current', 'page');
for (const section of document.querySelectorAll('[data-category]')) {
  section.hidden = section.dataset.category !== kind;
}

const filters = document.getElementById('filters');
if (filters) {
  const posts = Array.from(document.querySelectorAll('.entry'), node => ({
    node,
    date: node.querySelector('time').dateTime,
    tags: Array.from(node.querySelectorAll('.topic'), tag => tag.textContent),
    text: (node.textContent + ' ' + node.dataset.keywords).toLowerCase()
  }));
  const pages = document.getElementById('pagination');
  const prev = document.getElementById('prev');
  const next = document.getElementById('next');
  let current = 1;

  function render(page) {
    const values = new FormData(filters);
    const {q, tag, from, to, sort} = Object.fromEntries(values);
    const words = q.toLowerCase().trim().split(/\s+/);
    const results = posts.filter(({node, date, tags, text}) =>
      node.dataset.kind === kind &&
      (!tag || tags.includes(tag)) && (!from || date >= from) && (!to || date <= to) &&
      words.every(word => text.includes(word))
    );
    if (sort === 'asc') results.reverse();
    const count = Math.ceil(results.length / 10);
    current = Math.max(1, Math.min(count, Number.parseInt(page, 10) || 1));
    for (const {node} of posts) node.hidden = true;
    for (const {node} of results.slice((current - 1) * 10, current * 10)) {
      pages.before(node);
      node.hidden = false;
    }
    document.getElementById('no-matches').hidden = !!results.length;
    pages.hidden = count < 2;
    prev.disabled = current === 1;
    next.disabled = current >= count;
    document.getElementById('page-info').textContent = current + ' / ' + count;
    const url = new URL(location.href);
    url.search = '';
    if (kind !== 'papers') url.searchParams.set('category', kind);
    for (const [key, value] of values) {
      if (value && !(key === 'sort' && value === 'desc')) url.searchParams.set(key, value);
    }
    if (current > 1) url.searchParams.set('page', current);
    if (location.protocol !== 'file:') history.replaceState(null, '', url);
  }

  for (const field of filters.elements) {
    if (field.name && params.has(field.name)) {
      field.value = params.get(field.name);
      if (field.selectedIndex === -1) field.selectedIndex = 0;
    }
  }
  filters.hidden = false;
  filters.addEventListener('input', () => render(1));
  filters.addEventListener('submit', e => e.preventDefault());
  filters.addEventListener('reset', () => requestAnimationFrame(() => render(1)));
  for (const button of [prev, next]) {
    button.addEventListener('click', () => {
      render(current + (button === next ? 1 : -1));
      filters.scrollIntoView();
    });
  }
  render(params.get('page'));
}
