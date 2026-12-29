(function () {
  'use strict';

  const DATA = window.AI_MODEL_DATA || { models: [], updated: '', rate: 7.2 };
  const RATE = DATA.rate || 7.2;
  const CATEGORY_LABELS = { flagship: '旗舰', reasoning: '推理', lite: '轻量', open: '开源权重' };

  const state = {
    query: '',
    category: 'all',
    provider: 'all',
    sort: 'input-asc',
    currency: 'USD'
  };

  const $ = (sel) => document.querySelector(sel);
  const els = {
    stats: $('#stats'),
    search: $('#searchInput'),
    chips: $('#categoryChips'),
    provider: $('#providerSelect'),
    sort: $('#sortSelect'),
    body: $('#tableBody'),
    count: $('#resultCount'),
    empty: $('#emptyState'),
    currencyToggle: $('#currencyToggle'),
    themeToggle: $('#themeToggle'),
    themeIcon: $('#themeIcon'),
    updatedAt: $('#updatedAt'),
    updatedAt2: $('#updatedAt2')
  };

  const MAX_INPUT = Math.max.apply(null, DATA.models.map((m) => m.input).concat([1]));
  const MAX_OUTPUT = Math.max.apply(null, DATA.models.map((m) => m.output).concat([1]));

  /* ── 格式化工具 ── */
  function money(usd) {
    if (usd === 0) return '免费';
    const value = state.currency === 'CNY' ? usd * RATE : usd;
    const digits = value >= 1 ? 2 : value >= 0.1 ? 3 : 4;
    const text = value.toFixed(digits).replace(/\.?0+$/, '');
    return (state.currency === 'CNY' ? '¥' : '$') + text;
  }

  function contextLabel(tokens) {
    if (tokens >= 1000000) return (tokens / 1000000).toFixed(tokens % 1000000 === 0 ? 0 : 1) + 'M';
    return Math.round(tokens / 1000) + 'K';
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  /* ── 筛选与排序 ── */
  function filtered() {
    const q = state.query.trim().toLowerCase();
    let list = DATA.models.filter((m) => {
      if (state.category === 'free' && !(m.input === 0 && m.output === 0)) return false;
      if (state.category !== 'all' && state.category !== 'free' && m.category !== state.category) return false;
      if (state.provider !== 'all' && m.provider !== state.provider) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.provider.toLowerCase().includes(q) ||
        (m.note || '').toLowerCase().includes(q) ||
        (CATEGORY_LABELS[m.category] || '').toLowerCase().includes(q)
      );
    });

    const by = {
      'input-asc': (a, b) => a.input - b.input || a.output - b.output,
      'input-desc': (a, b) => b.input - a.input || b.output - a.output,
      'output-asc': (a, b) => a.output - b.output || a.input - b.input,
      'output-desc': (a, b) => b.output - a.output || b.input - a.input,
      'context-desc': (a, b) => b.context - a.context || a.input - b.input,
      'name-asc': (a, b) => a.name.localeCompare(b.name, 'en'),
      'provider-asc': (a, b) => a.provider.localeCompare(b.provider, 'zh-CN') || a.input - b.input
    }[state.sort];

    list = list.slice().sort(by);
    return list;
  }

  /* ── 渲染统计卡片 ── */
  function renderStats() {
    const models = DATA.models;
    const providers = new Set(models.map((m) => m.provider));
    const paid = models.filter((m) => m.input > 0);
    const cheapestIn = paid.reduce((a, b) => (a.input <= b.input ? a : b), paid[0]);
    const cheapestOut = paid.reduce((a, b) => (a.output <= b.output ? a : b), paid[0]);
    const freeCount = models.filter((m) => m.input === 0 && m.output === 0).length;

    const cards = [
      { label: '收录模型', value: models.length + ' 个', hint: freeCount ? `其中 ${freeCount} 个完全免费` : '持续更新中' },
      { label: '覆盖厂商', value: providers.size + ' 家', hint: '国内外主流供应商' },
      { label: '最低输入价', value: money(Math.min.apply(null, paid.map((m) => m.input))) + ' / 1M', hint: cheapestIn ? cheapestIn.name : '' },
      { label: '最低输出价', value: money(Math.min.apply(null, paid.map((m) => m.output))) + ' / 1M', hint: cheapestOut ? cheapestOut.name : '' }
    ];

    els.stats.innerHTML = cards
      .map(
        (c) => `<div class="stat">
          <div class="label">${escapeHtml(c.label)}</div>
          <div class="value">${escapeHtml(c.value)}</div>
          <div class="hint">${escapeHtml(c.hint)}</div>
        </div>`
      )
      .join('');
  }

  /* ── 渲染筛选器 ── */
  function renderControls() {
    const cats = [
      { id: 'all', label: '全部' },
      { id: 'flagship', label: '旗舰' },
      { id: 'reasoning', label: '推理' },
      { id: 'lite', label: '轻量' },
      { id: 'open', label: '开源权重' },
      { id: 'free', label: '免费' }
    ];
    els.chips.innerHTML = cats
      .map(
        (c) =>
          `<button type="button" class="chip${c.id === state.category ? ' is-active' : ''}" data-category="${c.id}">${c.label}</button>`
      )
      .join('');

    const providers = Array.from(new Set(DATA.models.map((m) => m.provider))).sort((a, b) => a.localeCompare(b, 'zh-CN'));
    els.provider.innerHTML =
      '<option value="all">全部厂商</option>' +
      providers.map((p) => `<option value="${escapeHtml(p)}">${escapeHtml(p)}</option>`).join('');

    els.updatedAt.textContent = '更新于 ' + DATA.updated;
    els.updatedAt2.textContent = DATA.updated;
  }

  /* ── 渲染表格 ── */
  function priceCell(usd, max) {
    const isFree = usd === 0;
    const pct = isFree ? 0 : Math.max(4, Math.round((usd / max) * 100));
    const sub = state.currency === 'USD' && !isFree
      ? ''
      : '';
    return `<td class="price-cell">
      <div class="price-value${isFree ? ' is-free' : ''}">${escapeHtml(money(usd))}</div>
      <div class="price-sub">${escapeHtml(sub)}</div>
      ${isFree ? '' : `<span class="bar" aria-hidden="true"><i style="width:${pct}%"></i></span>`}
    </td>`;
  }

  function renderTable() {
    const list = filtered();

    els.body.innerHTML = list
      .map((m) => {
        const badges = [
          `<span class="badge">${CATEGORY_LABELS[m.category] || m.category}</span>`,
          m.vision ? '<span class="badge">视觉</span>' : '',
          m.official === false ? '<span class="badge open">托管价</span>' : ''
        ].join('');

        return `<tr>
          <td class="col-model">
            <div class="model-name">${escapeHtml(m.name)}${badges}</div>
            <div class="model-provider">${escapeHtml(m.provider)}</div>
          </td>
          ${priceCell(m.input, MAX_INPUT)}
          ${priceCell(m.output, MAX_OUTPUT)}
          <td class="price-cell hide-sm">${m.cached != null ? escapeHtml(money(m.cached)) : '<span class="muted">—</span>'}</td>
          <td class="ctx hide-sm">${escapeHtml(contextLabel(m.context))}</td>
          <td class="note-cell hide-md">${escapeHtml(m.note || '—')}</td>
        </tr>`;
      })
      .join('');

    els.empty.hidden = list.length > 0;
    els.count.textContent = `共 ${list.length} 个模型 · 价格单位：${state.currency === 'CNY' ? '人民币' : '美元'} / 每 100 万 tokens`;
  }

  function renderAll() {
    renderStats();
    renderTable();
  }

  /* ── 事件绑定 ── */
  els.search.addEventListener('input', (e) => {
    state.query = e.target.value;
    renderTable();
  });

  els.chips.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    state.category = btn.dataset.category;
    els.chips.querySelectorAll('.chip').forEach((c) => c.classList.toggle('is-active', c === btn));
    renderTable();
  });

  els.provider.addEventListener('change', (e) => {
    state.provider = e.target.value;
    renderTable();
  });

  els.sort.addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderTable();
  });

  els.currencyToggle.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-currency]');
    if (!btn) return;
    state.currency = btn.dataset.currency;
    els.currencyToggle.querySelectorAll('button').forEach((b) => b.classList.toggle('is-active', b === btn));
    renderAll();
  });

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    els.themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
    try { localStorage.setItem('ai-price-theme', theme); } catch (_) {}
  }

  els.themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  /* ── 初始化 ── */
  let saved = null;
  try { saved = localStorage.getItem('ai-price-theme'); } catch (_) {}
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved || (prefersDark ? 'dark' : 'light'));

  renderControls();
  renderAll();
})();
