(() => {
  const widget = document.querySelector('.note-like');
  if (!widget) return;

  const { slug } = widget.dataset;
  const button = widget.querySelector('button');
  const count = widget.querySelector('.like-count');
  const status = widget.querySelector('[role="status"]');
  const label = widget.querySelector('.like-label');
  const live = location.protocol === 'https:' &&
    location.origin === new URL(document.querySelector('link[rel="canonical"]').href).origin;
  const prefix = 'dodojordi_notes_' + slug + '_';
  const storageKey = (live ? 'like:' : 'preview-like:') + slug;
  let busy = false;
  let liked = null;

  // Separate increasing counters avoid overwriting another visitor's vote.
  async function counter(side, increment = false) {
    const action = increment ? 'hit' : 'get';
    const key = encodeURIComponent(prefix + side);
    const response = await fetch('https://countapi.mileshilliard.com/api/v1/' + action + '/' + key, {
      cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer',
      signal: AbortSignal.timeout(15000)
    });
    if (!increment && response.status === 404) return 0;
    if (!response.ok) throw new Error('Counter unavailable');
    const { value } = await response.json();
    if (!/^\d+$/.test(String(value)) || !Number.isSafeInteger(Number(value))) {
      throw new Error('Invalid count');
    }
    return Number(value);
  }

  async function update(desired) {
    const saved = localStorage.getItem(storageKey) === '1';
    const change = desired !== null && desired !== saved;
    let total;
    if (change) {
      // Check storage before sending a non-idempotent request.
      localStorage.setItem(storageKey, saved ? '1' : '0');
      if (live) {
        const other = await counter(desired ? 'unlikes' : 'likes');
        const changed = await counter(desired ? 'likes' : 'unlikes', true);
        total = desired ? changed - other : other - changed;
      }
      localStorage.setItem(storageKey, desired ? '1' : '0');
    } else if (live) {
      const [up, down] = await Promise.all([counter('likes'), counter('unlikes')]);
      total = up - down;
    }
    liked = change ? desired : saved;
    button.setAttribute('aria-pressed', String(liked));
    label.textContent = liked ? 'Unlike' : 'Like';
    count.textContent = live ? Math.max(0, total).toLocaleString() : Number(liked);
    status.textContent = live ? '' : 'Local preview';
  }

  async function sync(desired = null) {
    if (busy) return;
    busy = true;
    button.disabled = true;
    try {
      if (navigator.locks) await navigator.locks.request(storageKey, () => update(desired));
      else await update(desired);
    } catch {
      status.textContent = 'Could not sync. Click to retry.';
      if (liked === null) label.textContent = 'Retry';
    } finally {
      button.disabled = false;
      widget.hidden = false;
      busy = false;
    }
  }
  button.addEventListener('click', () => sync(liked === null ? null : !liked));
  window.addEventListener('storage', event => { if (event.key === storageKey) sync(); });
  window.addEventListener('pageshow', event => { if (event.persisted) sync(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) sync(); });
  sync();
})();
