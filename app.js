(() => {
  'use strict';

  /* ============================================================
     Константы
     ============================================================ */

  const CATEGORY_ORDER = ['movies', 'series', 'anime', 'books'];
  const STATUS_ORDER = ['watched', 'current', 'planned'];

  const CATEGORIES = {
    movies: {
      label: 'Фильмы',
      singular: 'Фильм',
      icon: 'film',
      addLabel: 'Добавить фильм',
      formTitle: 'Новый фильм',
      emptyWatched: 'Пока нет просмотренных фильмов',
      emptyPlanned: 'Пока нет фильмов в планах',
      emptyWatchedText: 'Здесь появятся фильмы, которые вы уже посмотрели. Поставьте оценку и сохраните впечатления.',
      emptyPlannedText: 'Добавьте фильмы, которые хотите посмотреть, — они будут ждать вас здесь.',
      emptyCurrent: 'Пока нет фильмов в работе',
      emptyCurrentText: 'Здесь будут фильмы, которые вы смотрите прямо сейчас. Отметите просмотренными — они перейдут в «Посмотрел».',
      genres: ['Драма', 'Комедия', 'Триллер', 'Фантастика', 'Боевик', 'Мелодрама', 'Детектив', 'Ужасы', 'Приключения', 'Анимация', 'Криминал', 'Биография']
    },
    series: {
      label: 'Сериалы',
      singular: 'Сериал',
      icon: 'tv',
      addLabel: 'Добавить сериал',
      formTitle: 'Новый сериал',
      emptyWatched: 'Пока нет просмотренных сериалов',
      emptyPlanned: 'Пока нет сериалов в планах',
      emptyWatchedText: 'Здесь появятся сериалы, которые вы уже посмотрели. Можно оценить их и написать пару слов.',
      emptyPlannedText: 'Добавьте сериалы, которые хотите посмотреть, — они будут ждать вас здесь.',
      emptyCurrent: 'Пока нет сериалов в работе',
      emptyCurrentText: 'Здесь будут сериалы, которые вы смотрите прямо сейчас. Отметите просмотренными — они перейдут в «Посмотрел».',
      genres: ['Драма', 'Комедия', 'Триллер', 'Фантастика', 'Детектив', 'Криминал', 'Мелодрама', 'Документальный', 'Фэнтези', 'Исторический']
    },
    anime: {
      label: 'Аниме',
      singular: 'Аниме',
      icon: 'sparkles',
      addLabel: 'Добавить аниме',
      formTitle: 'Новое аниме',
      emptyWatched: 'Пока нет просмотренного аниме',
      emptyPlanned: 'Пока нет аниме в планах',
      emptyWatchedText: 'Здесь появятся аниме, которые вы уже посмотрели. Оценка и рецензия помогут вспомнить впечатления.',
      emptyPlannedText: 'Добавьте аниме, которые хотите посмотреть, — они будут ждать вас здесь.',
      emptyCurrent: 'Пока нет аниме в работе',
      emptyCurrentText: 'Здесь будет аниме, которое вы смотрите прямо сейчас. Отметите просмотренными — оно перейдёт в «Посмотрел».',
      genres: ['Сёнэн', 'Сёдзё', 'Исэкай', 'Романтика', 'Фэнтези', 'Комедия', 'Драма', 'Триллер', 'Слайс-оф-лайф', 'Меха', 'Спорт', 'Приключения']
    },
    books: {
      label: 'Книги',
      singular: 'Книга',
      icon: 'book',
      addLabel: 'Добавить книгу',
      formTitle: 'Новая книга',
      emptyWatched: 'Пока нет прочитанных книг',
      emptyPlanned: 'Пока нет книг в планах',
      emptyWatchedText: 'Здесь появятся книги, которые вы уже прочитали. Можно сохранить оценку, автора и впечатления.',
      emptyPlannedText: 'Добавьте книги, которые хотите прочитать, — они будут ждать вас здесь.',
      emptyCurrent: 'Пока нет книг в работе',
      emptyCurrentText: 'Здесь будут книги, которые вы читаете прямо сейчас. Отметите прочитанными — они перейдут в «Прочитал».',
      genres: ['Роман', 'Фантастика', 'Фэнтези', 'Детектив', 'Нон-фикшн', 'Психология', 'История', 'Поэзия', 'Классика', 'Биография', 'Триллер', 'Саморазвитие']
    }
  };

  const MONTHS = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
  const MONTHS_GENITIVE = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  const SORT_LABELS = {
    newest: 'По дате добавления',
    rating: 'По оценке',
    watched: 'По дате просмотра',
    title: 'По названию'
  };
  const HUE = { movies: 236, series: 278, anime: 342, books: 26 };
  const ITEMS_KEY = 'polka.items.v1';
  const PREFS_KEY = 'polka.prefs.v1';
  const SORT_MIGRATED_KEY = 'polka.sort-migrated.v1';
  const CURRENT_YEAR = new Date().getFullYear();

  function statusLabel(status, categoryKey = null) {
    const books = categoryKey === 'books';
    if (status === 'watched') return books ? 'Прочитал' : 'Посмотрел';
    if (status === 'current') return books ? 'Сейчас читаю' : 'Сейчас смотрю';
    return books ? 'Хочу прочитать' : 'Хочу посмотреть';
  }

  function statusShortLabel(status, categoryKey = null) {
    if (status === 'watched') return categoryKey === 'books' ? 'Прочитал' : 'Посмотрел';
    if (status === 'current') return categoryKey === 'books' ? 'Читаю' : 'Сейчас';
    return 'В планах';
  }

  /* ============================================================
     Утилиты
     ============================================================ */

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }
  const escapeAttr = escapeHtml;

  function icon(name, className = 'icon') {
    return `<svg class="${className}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  }

  function uid() {
    try {
      if (window.crypto && typeof window.crypto.randomUUID === 'function') return window.crypto.randomUUID();
    } catch (e) {}
    return 'it_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 9);
  }

  function hashString(str) {
    let hash = 2166136261;
    for (let i = 0; i < str.length; i += 1) {
      hash ^= str.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function norm(value) {
    return String(value ?? '').toLocaleLowerCase('ru').replace(/ё/g, 'е').trim();
  }

  function plural(number, one, few, many) {
    const abs = Math.abs(number) % 100;
    const last = abs % 10;
    if (abs > 10 && abs < 20) return many;
    if (last > 1 && last < 5) return few;
    if (last === 1) return one;
    return many;
  }

  function formatMonthYear(month, year) {
    if (!year) return '';
    if (!month) return String(year);
    return `${MONTHS[month - 1]} ${year}`;
  }

  function formatFullDate(iso) {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '';
    return `${date.getDate()} ${MONTHS_GENITIVE[date.getMonth()]} ${date.getFullYear()}`;
  }

  function toIsoDate(value) {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? '' : date.toISOString();
  }

  function coverVars(title, category) {
    const hash = hashString(`${category}:${title}`);
    const base = HUE[category] ?? 220;
    const hue1 = (base + (hash % 26) - 13 + 360) % 360;
    const hue2 = (base + ((hash >>> 6) % 40) - 20 + 360) % 360;
    const sat1 = 60 + (hash % 16);
    const sat2 = Math.max(46, sat1 - 10);
    const light1 = 54 + ((hash >>> 3) % 9);
    const light2 = 33 + ((hash >>> 9) % 9);
    return `--c1:hsl(${hue1} ${sat1}% ${light1}%);--c2:hsl(${hue2} ${sat2}% ${light2}%)`;
  }

  function initialOf(title) {
    const chars = Array.from(String(title).trim());
    const first = chars.find((ch) => /[\p{L}\p{N}]/u.test(ch)) || chars[0] || '?';
    return first.toUpperCase();
  }

  function normalizeGenres(input) {
    const source = Array.isArray(input) ? input : String(input ?? '').split(',');
    const seen = new Set();
    const result = [];
    for (let value of source) {
      value = String(value).trim().replace(/\s+/g, ' ').slice(0, 40);
      const key = norm(value);
      if (value && !seen.has(key)) {
        seen.add(key);
        result.push(value);
      }
      if (result.length >= 6) break;
    }
    return result;
  }

  const COVER_DATA_LIMIT = 280000;

  function validCover(url) {
    const value = String(url ?? '').trim();
    if (/^https?:\/\/\S+$/i.test(value)) return value.slice(0, 2000);
    if (/^data:image\/(png|jpe?g|webp|gif);base64,[a-z0-9+/=]+$/i.test(value)) {
      return value.length <= COVER_DATA_LIMIT ? value : '';
    }
    return '';
  }

  function sanitizeItem(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const title = String(raw.title ?? '').trim().slice(0, 200);
    if (!title) return null;
    const category = CATEGORY_ORDER.includes(raw.category) ? raw.category : null;
    if (!category) return null;

    const status = STATUS_ORDER.includes(raw.status) ? raw.status : 'watched';
    const genres = normalizeGenres(raw.genres ?? raw.genre);

    let rating = Number(raw.rating);
    rating = Number.isFinite(rating) && rating >= 1 && rating <= 10 ? Math.round(rating) : null;
    if (status !== 'watched') rating = null;

    let month = Number(raw.month);
    month = Number.isInteger(month) && month >= 1 && month <= 12 ? month : null;
    let year = Number(raw.year);
    year = Number.isInteger(year) && year >= 1900 && year <= CURRENT_YEAR ? year : null;
    if (!year) month = null;
    if (status !== 'watched') {
      month = null;
      year = null;
    }

    const createdAt = toIsoDate(raw.createdAt) || new Date().toISOString();
    return {
      id: String(raw.id || uid()),
      title,
      category,
      status,
      genres,
      rating,
      review: String(raw.review ?? '').trim().slice(0, 5000),
      progress: status === 'current' ? String(raw.progress ?? '').trim().slice(0, 120) : '',
      month,
      year,
      author: category === 'books' ? String(raw.author ?? '').trim().slice(0, 120) : '',
      cover: validCover(raw.cover),
      favorite: Boolean(raw.favorite),
      createdAt,
      updatedAt: toIsoDate(raw.updatedAt) || createdAt
    };
  }

  /* ============================================================
     Хранилище
     ============================================================ */

  let items = [];
  let prefs = { theme: 'system', view: 'grid', sort: 'watched', sortList: 'newest' };

  const state = {
    view: 'overview',
    status: 'watched',
    search: '',
    genre: 'all',
    favoriteOnly: false
  };

  function loadItems() {
    try {
      const raw = localStorage.getItem(ITEMS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      const list = Array.isArray(parsed) ? parsed : parsed && Array.isArray(parsed.items) ? parsed.items : [];
      const seen = new Set();
      return list.map(sanitizeItem).filter(Boolean).map((item) => {
        if (seen.has(item.id)) item.id = uid();
        seen.add(item.id);
        return item;
      });
    } catch (e) {
      console.warn('Не удалось загрузить коллекцию', e);
      return [];
    }
  }

  function loadPrefs() {
    const defaults = { theme: 'system', view: 'grid', sort: 'watched', sortList: 'newest' };
    try {
      const raw = JSON.parse(localStorage.getItem(PREFS_KEY) || '{}');
      let sort = ['newest', 'rating', 'watched', 'title'].includes(raw.sort) ? raw.sort : defaults.sort;

      /* Однократная миграция: раньше по умолчанию sorting был «по дате добавления»,
         теперь в «Посмотрел» по умолчанию хронология просмотра. */
      if (raw.sort === 'newest' && !localStorage.getItem(SORT_MIGRATED_KEY)) {
        sort = 'watched';
        try { localStorage.setItem(SORT_MIGRATED_KEY, '1'); } catch (e) { /* noop */ }
      }

      let sortList = ['newest', 'title'].includes(raw.sortList) ? raw.sortList : defaults.sortList;
      if (!raw.sortList && ['newest', 'title'].includes(raw.sort)) sortList = raw.sort;

      return {
        theme: ['system', 'light', 'dark'].includes(raw.theme) ? raw.theme : defaults.theme,
        view: ['grid', 'list'].includes(raw.view) ? raw.view : defaults.view,
        sort,
        sortList
      };
    } catch (e) {
      return defaults;
    }
  }

  function persistItems() {
    try {
      localStorage.setItem(ITEMS_KEY, JSON.stringify(items));
      scheduleSyncPush();
      return true;
    } catch (e) {
      showToast('Не удалось сохранить данные. Возможно, закончилось место.');
      return false;
    }
  }

  function persistPrefs() {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch (e) {
      console.warn('Не удалось сохранить настройки', e);
    }
  }

  /* ============================================================
     Тема
     ============================================================ */

  const mediaDark = window.matchMedia('(prefers-color-scheme: dark)');

  function effectiveTheme() {
    if (prefs.theme === 'system') return mediaDark.matches ? 'dark' : 'light';
    return prefs.theme;
  }

  function updateThemeUI() {
    const theme = effectiveTheme();
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === 'dark' ? '#0b0b0d' : '#f5f5f7';

    $$('[data-theme-icon] use').forEach((use) => {
      use.setAttribute('href', theme === 'dark' ? '#i-sun' : '#i-moon');
    });
    $$('[data-theme-label]').forEach((label) => {
      label.textContent = theme === 'dark' ? 'Светлая тема' : 'Тёмная тема';
    });
    $$('[data-theme-choice]').forEach((button) => {
      const active = button.dataset.themeChoice === prefs.theme;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }

  function applyTheme() {
    const theme = effectiveTheme();
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    updateThemeUI();
  }

  function setTheme(theme) {
    if (!['system', 'light', 'dark'].includes(theme)) return;
    prefs.theme = theme;
    persistPrefs();
    applyTheme();
  }

  function toggleTheme() {
    prefs.theme = effectiveTheme() === 'dark' ? 'light' : 'dark';
    persistPrefs();
    applyTheme();
  }

  if (typeof mediaDark.addEventListener === 'function') {
    mediaDark.addEventListener('change', () => {
      if (prefs.theme === 'system') applyTheme();
    });
  }

  /* ============================================================
     Подсчёты
     ============================================================ */

  function categoryItems(category, status = null) {
    return items.filter((item) => item.category === category && (!status || item.status === status));
  }

  function getTopGenres(list, limit = 5) {
    const map = new Map();
    for (const item of list) {
      for (const genre of item.genres) {
        const key = norm(genre);
        const entry = map.get(key);
        if (entry) entry.count += 1;
        else map.set(key, { name: genre, count: 1 });
      }
    }
    return Array.from(map.values())
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'ru'))
      .slice(0, limit);
  }

  function getGenreOptions(category, status = state.status) {
    const map = new Map();
    for (const item of categoryItems(category, status)) {
      for (const genre of item.genres) {
        const key = norm(genre);
        const entry = map.get(key);
        if (entry) entry.count += 1;
        else map.set(key, { name: genre, count: 1 });
      }
    }
    return Array.from(map.values()).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'ru'));
  }

  function getSortOptions() {
    return state.status === 'watched' ? ['watched', 'rating', 'newest', 'title'] : ['newest', 'title'];
  }

  function watchedKey(item) {
    return item.year ? item.year * 12 + (item.month || 1) : 0;
  }

  function compareNewest(a, b) {
    return new Date(b.createdAt) - new Date(a.createdAt) || a.title.localeCompare(b.title, 'ru');
  }

  function compareOldest(a, b) {
    return new Date(a.createdAt) - new Date(b.createdAt) || a.title.localeCompare(b.title, 'ru');
  }

  function activeSort() {
    return state.status === 'watched' ? prefs.sort : prefs.sortList;
  }

  function sortItems(list) {
    const result = list.slice();
    const sort = activeSort();
    if (sort === 'rating') {
      result.sort((a, b) => (b.rating ?? -1) - (a.rating ?? -1) || compareNewest(a, b));
    } else if (sort === 'watched') {
      /* В «Посмотрел» — хронология: сверху более ранние просмотры, снизу поздние */
      result.sort((a, b) => watchedKey(a) - watchedKey(b) || compareOldest(a, b));
    } else if (sort === 'title') {
      result.sort((a, b) => a.title.localeCompare(b.title, 'ru', { sensitivity: 'base', numeric: true }));
    } else {
      result.sort(compareNewest);
    }
    return result;
  }

  function filterItems(list) {
    const terms = norm(state.search).split(/\s+/).filter(Boolean);
    return list.filter((item) => {
      if (state.favoriteOnly && !item.favorite) return false;
      if (state.genre !== 'all' && !item.genres.some((genre) => norm(genre) === norm(state.genre))) return false;
      if (terms.length) {
        const haystack = norm([
          item.title,
          item.author,
          ...item.genres,
          item.review,
          CATEGORIES[item.category].label
        ].join(' '));
        if (!terms.every((term) => haystack.includes(term))) return false;
      }
      return true;
    });
  }

  /* ============================================================
     Общие кусочки разметки
     ============================================================ */

  function metaLine(item) {
    const category = CATEGORIES[item.category];
    const parts = [];
    if (item.category === 'books' && item.author) parts.push(item.author);
    else if (item.genres.length) parts.push(item.genres[0]);
    if (item.status === 'current' && item.progress) parts.push(item.progress);
    else if (item.status === 'watched' && item.year) parts.push(formatMonthYear(item.month, item.year));
    if (!parts.length) parts.push(category.singular);
    return parts.join(' · ');
  }

  function metaShort(item) {
    if (item.status === 'current' && item.progress) return item.progress;
    if (item.category === 'books' && item.author) return item.author;
    if (item.genres.length) return item.genres[0];
    return CATEGORIES[item.category].singular;
  }

  function dateLine(item) {
    return item.status === 'watched' ? formatMonthYear(item.month, item.year) : '';
  }

  function coverMarkup(item, className = 'cover', initialClass = 'cover-initial') {
    const style = coverVars(item.title, item.category);
    const image = item.cover
      ? `<img class="cover-img" src="${escapeAttr(item.cover)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">`
      : '';
    return {
      style,
      inner: `${image}<span class="${initialClass}">${escapeHtml(initialOf(item.title))}</span>`
    };
  }

  function itemCard(item) {
    const category = CATEGORIES[item.category];
    const cover = coverMarkup(item);
    const favoriteLabel = item.favorite ? 'Убрать из избранного' : 'В избранное';
    const quote = item.review
      ? `<span class="meta-quote" title="Есть рецензия">${icon('quote')}</span>`
      : '';
    const rating = item.rating != null
      ? `<span class="rating-badge">${icon('star')}${item.rating}</span>`
      : '';
    return `
      <article class="item-card" data-action="open-item" data-id="${escapeAttr(item.id)}" role="button" tabindex="0" aria-label="Открыть «${escapeAttr(item.title)}»">
        <div class="cover" style="${cover.style}">
          ${cover.inner}
          <span class="cover-watermark">${icon(category.icon)}</span>
          <button class="heart-btn${item.favorite ? ' is-active' : ''}" type="button" data-action="toggle-fav" data-id="${escapeAttr(item.id)}" aria-label="${favoriteLabel}" aria-pressed="${item.favorite}">${icon('heart')}</button>
          ${rating}
        </div>
        <div class="card-body">
          <h3 class="card-title">${escapeHtml(item.title)}</h3>
          <div class="card-meta">
            <span class="card-meta-text">${escapeHtml(metaLine(item))}</span>
            ${quote}
          </div>
        </div>
      </article>`;
  }

  function listRow(item) {
    const cover = coverMarkup(item, 'list-cover', 'mini-initial');
    const favoriteLabel = item.favorite ? 'Убрать из избранного' : 'В избранное';
    const review = item.review
      ? `<div class="list-review">${icon('quote')}<span>${escapeHtml(item.review)}</span></div>`
      : '<div class="list-review"></div>';
    const rating = item.rating != null
      ? `<div class="list-rating">${icon('star')}${item.rating}</div>`
      : '<div class="list-rating"></div>';
    return `
      <article class="list-row" data-action="open-item" data-id="${escapeAttr(item.id)}" role="button" tabindex="0" aria-label="Открыть «${escapeAttr(item.title)}»">
        <div class="${'list-cover'}" style="${cover.style}">${cover.inner}</div>
        <div class="list-main">
          <div class="list-title">${escapeHtml(item.title)}</div>
          <div class="list-meta">${escapeHtml(metaShort(item))}</div>
        </div>
        ${review}
        ${rating}
        <div class="list-date">${escapeHtml(dateLine(item))}</div>
        <button class="list-heart${item.favorite ? ' is-active' : ''}" type="button" data-action="toggle-fav" data-id="${escapeAttr(item.id)}" aria-label="${favoriteLabel}" aria-pressed="${item.favorite}">${icon('heart')}</button>
      </article>`;
  }

  function miniRow(item, options = {}) {
    const category = CATEGORIES[item.category];
    const cover = coverMarkup(item, 'mini-cover', 'mini-initial');
    const withoutDate = options.planned || options.current;
    const metaParts = [category.singular];
    if (withoutDate) {
      if (item.status === 'current' && item.progress) metaParts.push(item.progress);
      else if (item.genres.length) metaParts.push(item.genres[0]);
    } else if (item.year) {
      metaParts.push(formatMonthYear(item.month, item.year));
    }
    const rating = !withoutDate && item.rating != null
      ? `<span class="mini-rating">${icon('star')}${item.rating}</span>`
      : '';
    const doneLabel = item.category === 'books' ? 'Отметить прочитанным' : 'Отметить просмотренным';
    const startLabel = statusLabel('current', item.category);
    const quickActions = options.planned
      ? `<span class="mini-actions">
          <button class="mini-check" type="button" data-action="mark-current" data-id="${escapeAttr(item.id)}" aria-label="${startLabel}" title="${startLabel}">${icon('play')}</button>
          <button class="mini-check" type="button" data-action="mark-watched" data-id="${escapeAttr(item.id)}" aria-label="${doneLabel}" title="${doneLabel}">${icon('check')}</button>
        </span>`
      : options.current
        ? `<button class="mini-check" type="button" data-action="mark-watched" data-id="${escapeAttr(item.id)}" aria-label="${doneLabel}" title="${doneLabel}">${icon('check')}</button>`
        : '';
    return `
      <div class="mini-row" data-action="open-item" data-id="${escapeAttr(item.id)}" role="button" tabindex="0" aria-label="Открыть «${escapeAttr(item.title)}»">
        <div class="mini-cover" style="${cover.style}">${cover.inner}</div>
        <div class="mini-main">
          <div class="mini-title">${escapeHtml(item.title)}</div>
          <div class="mini-meta">${escapeHtml(metaParts.join(' · '))}</div>
        </div>
        ${rating}
        ${quickActions}
      </div>`;
  }

  /* ============================================================
     Страница «Обзор»
     ============================================================ */

  function statCard(label, value, note, iconName, extraClass = '') {
    return `
      <div class="stat-card">
        <div class="stat-label">${label}</div>
        <div class="stat-value">${value}</div>
        <div class="stat-note">${note}</div>
        <span class="stat-icon ${extraClass}">${icon(iconName)}</span>
      </div>`;
  }

  function welcomeHTML() {
    const buttons = CATEGORY_ORDER.map((key) => {
      const category = CATEGORIES[key];
      return `<button class="btn btn-secondary" type="button" data-action="add" data-cat="${key}">${icon(category.icon)}${category.addLabel}</button>`;
    }).join('');
    return `
      <div class="welcome">
        <div class="welcome-icon">${icon('logo')}</div>
        <h2>Соберите свою полку</h2>
        <p>Добавьте первый фильм, сериал, аниме или книгу. Отмечайте просмотренное, сохраняйте оценки и рецензии, а список желаемого пусть ждёт своего часа.</p>
        <div class="welcome-actions">${buttons}</div>
        <p class="welcome-hint">Всё хранится только в вашем браузере. Резервную копию можно сделать в настройках.</p>
      </div>`;
  }

  function overviewHTML() {
    const watched = items.filter((item) => item.status === 'watched');
    const planned = items.filter((item) => item.status === 'planned');
    const current = items.filter((item) => item.status === 'current');
    const favorites = items.filter((item) => item.favorite);
    const recent = watched.slice().sort((a, b) => watchedKey(b) - watchedKey(a) || compareNewest(a, b)).slice(0, 5);
    const inProgress = current.slice().sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)).slice(0, 5);
    const upcoming = planned.slice().sort(compareNewest).slice(0, 4);
    const genres = getTopGenres(watched.length ? watched : items, 5);

    const head = `
      <div class="page-head">
        <div class="page-head-main">
          <div class="page-title-icon tint-overview">${icon('overview')}</div>
          <div>
            <div class="eyebrow">Коллекция</div>
            <h1 class="page-title">Обзор</h1>
            <p class="page-sub">Всё, что вы посмотрели и хотите посмотреть</p>
          </div>
        </div>
        <div class="page-actions">
          <button class="btn btn-primary" type="button" data-action="add">${icon('plus')}Добавить</button>
        </div>
      </div>`;

    if (!items.length) return head + welcomeHTML();

    const stats = `
      <div class="stats-grid">
        ${statCard('Посмотрено', String(watched.length), 'во всех разделах', 'check', 'is-blue')}
        ${statCard('Сейчас', String(current.length), 'смотрю или читаю', 'play', 'is-green')}
        ${statCard('В планах', String(planned.length), 'ждёт своего часа', 'bookmark')}
        ${statCard('Избранное', String(favorites.length), favorites.length ? 'отмечено сердечком' : 'пока пусто', 'heart', 'is-pink')}
      </div>`;

    const categoryTiles = CATEGORY_ORDER.map((key) => {
      const category = CATEGORIES[key];
      const watchedList = categoryItems(key, 'watched');
      const plannedList = categoryItems(key, 'planned');
      const currentList = categoryItems(key, 'current');
      const counts = [
        `${watchedList.length} посмотрено`,
        currentList.length ? `${currentList.length} сейчас` : '',
        `${plannedList.length} в планах`
      ].filter(Boolean).join(' · ');
      const meta = counts;
      return `
        <button class="cat-tile tint-${key}" type="button" data-nav="${key}">
          <span class="cat-tile-top">
            <span class="cat-tile-icon">${icon(category.icon)}</span>
            <span class="cat-tile-arrow">${icon('chevron-right')}</span>
          </span>
          <span>
            <span class="cat-tile-name">${category.label}</span>
            <span class="cat-tile-meta">${meta}</span>
          </span>
        </button>`;
    }).join('');

    const recentRows = recent.length
      ? recent.map((item) => miniRow(item)).join('')
      : '<div class="panel-empty">Здесь появятся записи, которые вы отметите просмотренными.</div>';

    const genreBars = genreBarsHTML(genres);

    const currentSection = inProgress.length
      ? `<section class="section">
          <div class="section-head">
            <h2 class="section-title">Сейчас смотрю</h2>
            <span class="section-sub">${current.length} ${plural(current.length, 'запись', 'записи', 'записей')}</span>
          </div>
          <div class="panel"><div class="mini-list">${inProgress.map((item) => miniRow(item, { current: true })).join('')}</div></div>
        </section>`
      : '';

    const upcomingSection = upcoming.length
      ? `<section class="section">
          <div class="section-head">
            <h2 class="section-title">${statusLabel('planned')}</h2>
            <span class="section-sub">${upcoming.length < planned.length ? `${upcoming.length} из ${planned.length}` : `${planned.length} ${plural(planned.length, 'запись', 'записи', 'записей')}`}</span>
          </div>
          <div class="panel"><div class="mini-list">${upcoming.map((item) => miniRow(item, { planned: true })).join('')}</div></div>
        </section>`
      : '';

    return head + stats + `
      <section class="section">
        <div class="section-head">
          <h2 class="section-title">Разделы</h2>
        </div>
        <div class="cat-grid">${categoryTiles}</div>
      </section>
      <section class="overview-columns section">
        <div class="panel">
          <div class="panel-head">
            <span class="panel-title">Недавно просмотрено</span>
            <span class="panel-hint">${recent.length < watched.length ? `${recent.length} из ${watched.length}` : `${watched.length} ${plural(watched.length, 'запись', 'записи', 'записей')}`}</span>
          </div>
          <div class="mini-list">${recentRows}</div>
        </div>
        <div class="panel">
          <div class="panel-head">
            <span class="panel-title">Любимые жанры</span>
            <span class="panel-hint">${watched.length ? 'по просмотренному' : 'по коллекции'}</span>
          </div>
          <div class="genre-bars">${genreBars}</div>
        </div>
      </section>
      ${currentSection}
      ${upcomingSection}`;
  }

  function getYearStats(list) {
    const map = new Map();
    for (const item of list) {
      if (!item.year) continue;
      const entry = map.get(item.year) || { year: item.year, count: 0 };
      entry.count += 1;
      map.set(item.year, entry);
    }
    return Array.from(map.values()).sort((a, b) => a.year - b.year);
  }

  function verticalBars(entries, ariaLabel) {
    if (!entries.length) return '';
    const max = entries.reduce((maxValue, entry) => Math.max(maxValue, entry.count), 1);
    return entries.map((entry) => {
      const height = Math.max(8, Math.round(entry.count / max * 100));
      return `
        <div class="year-col" title="${escapeAttr(entry.hint)}" aria-label="${escapeAttr(entry.hint)}">
          <span class="year-value">${entry.count}</span>
          <div class="year-bar-track"><div class="year-bar-fill" style="height:${height}%"></div></div>
          <span class="year-label">${escapeHtml(entry.label)}</span>
        </div>`;
    }).join('');
  }

  function genreBarsHTML(genres) {
    if (!genres.length) return '<div class="panel-empty">Добавьте жанры к записям — и здесь появится статистика.</div>';
    const maxGenre = genres[0].count;
    return genres.map((genre) => `
      <div class="genre-bar">
        <div class="genre-bar-head">
          <span class="genre-bar-name">${escapeHtml(genre.name)}</span>
          <span class="genre-bar-count">${genre.count} ${plural(genre.count, 'запись', 'записи', 'записей')}</span>
        </div>
        <div class="genre-bar-track"><div class="genre-bar-fill" style="width:${Math.max(6, Math.round(genre.count / maxGenre * 100))}%"></div></div>
      </div>`).join('');
  }

  function statsHTML() {
    const watched = items.filter((item) => item.status === 'watched');
    const current = items.filter((item) => item.status === 'current');
    const planned = items.filter((item) => item.status === 'planned');

    const head = `
      <div class="page-head">
        <div class="page-head-main">
          <div class="page-title-icon tint-overview">${icon('chart')}</div>
          <div>
            <div class="eyebrow">Аналитика</div>
            <h1 class="page-title">Статистика</h1>
            <p class="page-sub">Графики по годам, жанрам и оценкам</p>
          </div>
        </div>
      </div>`;

    if (!items.length) {
      return head + `
        <div class="empty tint-overview">
          <div class="empty-icon">${icon('chart')}</div>
          <h3>Статистики пока нет</h3>
          <p>Добавьте записи с оценками и датами — здесь появятся графики по годам, жанрам и оценкам.</p>
        </div>`;
    }

    const catRows = CATEGORY_ORDER.map((key) => {
      const category = CATEGORIES[key];
      const watchedList = categoryItems(key, 'watched');
      const currentList = categoryItems(key, 'current');
      const plannedList = categoryItems(key, 'planned');
      return `
        <div class="stats-cat tint-${key}">
          <span class="stats-cat-icon">${icon(category.icon)}</span>
          <div class="stats-cat-main">
            <span class="stats-cat-name">${category.label}</span>
            <span class="stats-cat-meta">${watchedList.length} посмотрено · ${currentList.length} сейчас · ${plannedList.length} в планах</span>
          </div>
          <button class="btn btn-ghost btn-sm" type="button" data-nav="${key}">Открыть</button>
        </div>`;
    }).join('');

    const yearStats = getYearStats(watched);
    const yearBars = verticalBars(yearStats.map((entry) => ({
      count: entry.count,
      label: String(entry.year),
      hint: `${entry.year}: ${entry.count} ${plural(entry.count, 'запись', 'записи', 'записей')}`
    })), 'Сколько записей просмотрено по годам');

    const unrated = watched.filter((item) => item.rating == null).length;
    const ratingBars = verticalBars(Array.from({ length: 10 }, (_, index) => {
      const value = index + 1;
      const count = watched.filter((item) => item.rating === value).length;
      return { count, label: String(value), hint: `Оценка ${value}: ${count} ${plural(count, 'запись', 'записи', 'записей')}` };
    }), 'Сколько записей получила каждую оценку');

    const genreList = getTopGenres(watched.length ? watched : items, 10);

    const yearSection = yearStats.length
      ? `<section class="section">
          <div class="section-head">
            <h2 class="section-title">По годам</h2>
            <span class="section-sub">${watched.length} ${plural(watched.length, 'запись', 'записи', 'записей')} всего</span>
          </div>
          <div class="panel"><div class="year-chart" role="img" aria-label="Сколько записей просмотрено по годам">${yearBars}</div></div>
        </section>`
      : '';

    const ratingSection = watched.length
      ? `<section class="section">
          <div class="section-head">
            <h2 class="section-title">По оценкам</h2>
            <span class="section-sub">${unrated ? `${unrated} без оценки` : 'все с оценками'}</span>
          </div>
          <div class="panel"><div class="year-chart" role="img" aria-label="Сколько записей получило каждую оценку">${ratingBars}</div></div>
        </section>`
      : '';

    return head + `
      <section class="section">
        <div class="section-head">
          <h2 class="section-title">По разделам</h2>
          <span class="section-sub">${items.length} ${plural(items.length, 'запись', 'записи', 'записей')}</span>
        </div>
        <div class="panel"><div class="stats-cats">${catRows}</div></div>
      </section>
      ${yearSection}
      ${ratingSection}
      <section class="section">
        <div class="section-head">
          <h2 class="section-title">По жанрам</h2>
          <span class="section-sub">${watched.length ? 'по просмотренному' : 'по коллекции'}</span>
        </div>
        <div class="panel"><div class="genre-bars">${genreBarsHTML(genreList)}</div></div>
      </section>`;
  }

  /* ============================================================
     Страница категории
     ============================================================ */

  function genreChipsHTML(category, options) {
    if (!options.length) return '';
    const allActive = state.genre === 'all';
    const chips = [
      `<button class="chip${allActive ? ' active' : ''}" type="button" data-action="set-genre" data-genre="all">Все</button>`
    ];
    for (const genre of options) {
      const active = !allActive && norm(genre.name) === norm(state.genre);
      chips.push(`<button class="chip${active ? ' active' : ''}" type="button" data-action="set-genre" data-genre="${escapeAttr(genre.name)}">${escapeHtml(genre.name)}</button>`);
    }
    return `<div class="genre-row" id="genre-row" aria-label="Фильтр по жанру">${chips.join('')}</div>`;
  }

  function categoryHTML(categoryKey) {
    const category = CATEGORIES[categoryKey];
    const watchedList = categoryItems(categoryKey, 'watched');
    const plannedList = categoryItems(categoryKey, 'planned');
    const currentList = categoryItems(categoryKey, 'current');
    const genreOptions = getGenreOptions(categoryKey);
    if (state.genre !== 'all' && !genreOptions.some((genre) => norm(genre.name) === norm(state.genre))) {
      state.genre = 'all';
    }
    if (!getSortOptions().includes(activeSort())) {
      if (state.status === 'watched') prefs.sort = 'watched';
      else prefs.sortList = 'newest';
      persistPrefs();
    }

    const subtitleParts = [
      `${statusLabel('watched', categoryKey)}: ${watchedList.length}`,
      `Сейчас: ${currentList.length}`,
      `В планах: ${plannedList.length}`
    ];

    const activeSortValue = activeSort();
    const sortOptions = getSortOptions()
      .map((value) => `<option value="${value}"${value === activeSortValue ? ' selected' : ''}>${SORT_LABELS[value]}</option>`)
      .join('');

    return `
      <div class="page-head">
        <div class="page-head-main">
          <div class="page-title-icon tint-${categoryKey}">${icon(category.icon)}</div>
          <div>
            <div class="eyebrow">Библиотека</div>
            <h1 class="page-title">${category.label}</h1>
            <p class="page-sub">${subtitleParts.join(' · ')}</p>
          </div>
        </div>
        <div class="page-actions">
          <button class="btn btn-primary" type="button" data-action="add" data-cat="${categoryKey}">${icon('plus')}Добавить</button>
        </div>
      </div>

      <div class="toolbar">
        <div class="segmented" role="tablist" aria-label="Статус">
          <button type="button" role="tab" aria-selected="${state.status === 'watched'}" class="${state.status === 'watched' ? 'active' : ''}" data-action="set-status" data-status="watched">${statusLabel('watched', categoryKey)} <span class="seg-count">${watchedList.length}</span></button>
          <button type="button" role="tab" aria-selected="${state.status === 'current'}" class="${state.status === 'current' ? 'active' : ''}" data-action="set-status" data-status="current"><span class="seg-full">${statusLabel('current', categoryKey)}</span><span class="seg-short">${statusShortLabel('current', categoryKey)}</span> <span class="seg-count">${currentList.length}</span></button>
          <button type="button" role="tab" aria-selected="${state.status === 'planned'}" class="${state.status === 'planned' ? 'active' : ''}" data-action="set-status" data-status="planned"><span class="seg-full">${statusLabel('planned', categoryKey)}</span><span class="seg-short">В планах</span> <span class="seg-count">${plannedList.length}</span></button>
        </div>
        <div class="toolbar-spacer"></div>
        <div class="search-field">
          ${icon('search')}
          <input id="search-input" type="search" value="${escapeAttr(state.search)}" placeholder="Поиск по коллекции" autocomplete="off" aria-label="Поиск по коллекции">
          <button class="search-clear" type="button" data-action="clear-search" aria-label="Очистить поиск"${state.search ? '' : ' hidden'}>${icon('x')}</button>
        </div>
        <div class="select-wrap">
          <select id="sort-select" aria-label="Сортировка">${sortOptions}</select>
          ${icon('chevron-down')}
        </div>
        <button class="icon-btn icon-btn-bordered${state.favoriteOnly ? ' active' : ''}" type="button" data-action="toggle-favorite-filter" aria-label="Только избранное" aria-pressed="${state.favoriteOnly}" title="Только избранное">${icon('heart')}</button>
        <div class="view-toggle" role="group" aria-label="Вид списка">
          <button type="button" class="${prefs.view === 'grid' ? 'active' : ''}" data-action="set-view" data-view="grid" aria-label="Сетка" aria-pressed="${prefs.view === 'grid'}">${icon('grid')}</button>
          <button type="button" class="${prefs.view === 'list' ? 'active' : ''}" data-action="set-view" data-view="list" aria-label="Список" aria-pressed="${prefs.view === 'list'}">${icon('list')}</button>
        </div>
      </div>

      ${genreChipsHTML(categoryKey, genreOptions)}
      <div id="results"></div>`;
  }

  function emptyStatusHTML(categoryKey) {
    const category = CATEGORIES[categoryKey];
    const empty = state.status === 'watched'
      ? { title: category.emptyWatched, text: category.emptyWatchedText }
      : state.status === 'current'
        ? { title: category.emptyCurrent, text: category.emptyCurrentText }
        : { title: category.emptyPlanned, text: category.emptyPlannedText };
    return `
      <div class="empty tint-${categoryKey}">
        <div class="empty-icon">${icon(category.icon)}</div>
        <h3>${empty.title}</h3>
        <p>${empty.text}</p>
        <button class="btn btn-primary" type="button" data-action="add" data-cat="${categoryKey}" data-status="${state.status}">${icon('plus')}${category.addLabel}</button>
      </div>`;
  }

  function emptySearchHTML() {
    const favoritesOnly = state.favoriteOnly && !state.search && state.genre === 'all';
    return `
      <div class="empty">
        <div class="empty-icon">${icon(favoritesOnly ? 'heart' : 'search')}</div>
        <h3>${favoritesOnly ? 'В избранном пока пусто' : 'Ничего не найдено'}</h3>
        <p>${favoritesOnly ? 'Отмечайте записи сердечком — они появятся здесь.' : 'Попробуйте изменить запрос или сбросить фильтры.'}</p>
        <button class="btn btn-secondary" type="button" data-action="reset-filters">Показать все</button>
      </div>`;
  }

  function renderResults() {
    const root = $('#results');
    if (!root || !CATEGORIES[state.view]) return;
    const categoryKey = state.view;
    const base = categoryItems(categoryKey, state.status);
    const list = sortItems(filterItems(base));
    const clearButton = $('.search-clear');
    if (clearButton) clearButton.hidden = !state.search;

    if (!list.length) {
      root.innerHTML = base.length ? emptySearchHTML() : emptyStatusHTML(categoryKey);
      return;
    }
    root.innerHTML = prefs.view === 'list'
      ? `<div class="items-list">${list.map(listRow).join('')}</div>`
      : `<div class="items-grid">${list.map(itemCard).join('')}</div>`;
  }

  /* ============================================================
     Отрисовка страницы и навигация
     ============================================================ */

  function updateChrome() {
    document.title = state.view === 'overview'
      ? 'Полка — личная коллекция'
      : state.view === 'stats'
        ? 'Статистика — Полка'
        : `${CATEGORIES[state.view].label} — Полка`;

    $$('.nav-item[data-nav], .bottom-nav-item[data-nav]').forEach((element) => {
      const active = element.dataset.nav === state.view;
      element.classList.toggle('active', active);
      if (active) element.setAttribute('aria-current', 'page');
      else element.removeAttribute('aria-current');
    });

    $$('.nav-count').forEach((element) => {
      const count = categoryItems(element.dataset.count).length;
      element.textContent = count ? String(count) : '';
    });

    const note = $('#storage-note');
    if (note) {
      const count = items.length;
      note.textContent = count
        ? `${count} ${plural(count, 'запись', 'записи', 'записей')} · локально`
        : 'Всё хранится на этом устройстве';
    }
    updateThemeUI();
  }

  function renderApp() {
    const page = $('#page');
    if (!page) return;
    page.innerHTML = state.view === 'overview'
      ? overviewHTML()
      : state.view === 'stats'
        ? statsHTML()
        : categoryHTML(state.view);
    updateChrome();
    if (CATEGORIES[state.view]) renderResults();
  }

  function navigate(view) {
    if (view !== 'overview' && view !== 'stats' && !CATEGORIES[view]) return;
    if ((state.view === 'overview' || state.view === 'stats') && CATEGORIES[view]) state.status = 'watched';
    state.view = view;
    state.search = '';
    state.genre = 'all';
    state.favoriteOnly = false;
    renderApp();
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  function setStatus(status) {
    if (!STATUS_ORDER.includes(status) || status === state.status) return;
    state.status = status;
    state.genre = 'all';
    renderApp();
    requestAnimationFrame(() => {
      const button = $(`#page [data-action="set-status"][data-status="${status}"]`);
      if (button) button.focus({ preventScroll: true });
    });
  }

  function setGenre(genre) {
    state.genre = genre || 'all';
    $$('#genre-row .chip').forEach((chip) => {
      const active = state.genre === 'all'
        ? chip.dataset.genre === 'all'
        : norm(chip.dataset.genre) === norm(state.genre);
      chip.classList.toggle('active', active);
    });
    renderResults();
  }

  function setView(view) {
    if (!['grid', 'list'].includes(view)) return;
    prefs.view = view;
    persistPrefs();
    $$('.view-toggle button').forEach((button) => {
      const active = button.dataset.view === view;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    renderResults();
  }

  function toggleFavoriteFilter() {
    state.favoriteOnly = !state.favoriteOnly;
    const button = $('[data-action="toggle-favorite-filter"]');
    if (button) {
      button.classList.toggle('active', state.favoriteOnly);
      button.setAttribute('aria-pressed', String(state.favoriteOnly));
    }
    renderResults();
  }

  function clearSearch() {
    state.search = '';
    const input = $('#search-input');
    if (input) {
      input.value = '';
      input.focus();
    }
    const clear = $('.search-clear');
    if (clear) clear.hidden = true;
    renderResults();
  }

  function resetFilters() {
    state.search = '';
    state.genre = 'all';
    state.favoriteOnly = false;
    renderApp();
    const input = $('#search-input');
    if (input) input.focus();
  }

  function toggleFavorite(id) {
    const item = items.find((entry) => entry.id === id);
    if (!item) return;
    item.favorite = !item.favorite;
    item.updatedAt = new Date().toISOString();
    persistItems();

    const label = item.favorite ? 'Убрать из избранного' : 'В избранное';
    $$('[data-action="toggle-fav"]').forEach((button) => {
      if (button.dataset.id !== id) return;
      button.classList.toggle('is-active', item.favorite);
      button.setAttribute('aria-pressed', String(item.favorite));
      button.setAttribute('aria-label', label);
    });
    $$('[data-action="toggle-detail-fav"]').forEach((button) => {
      if (button.dataset.id !== id) return;
      button.classList.toggle('is-active', item.favorite);
      button.setAttribute('aria-pressed', String(item.favorite));
      const text = button.querySelector('span');
      if (text) text.textContent = item.favorite ? 'В избранном' : 'В избранное';
    });
    if (state.favoriteOnly && !item.favorite) renderResults();
  }

  function markCurrent(id) {
    const item = items.find((entry) => entry.id === id);
    if (!item || item.status === 'current') return;
    item.status = 'current';
    item.rating = null;
    item.month = null;
    item.year = null;
    item.updatedAt = new Date().toISOString();
    const saved = persistItems();
    closeModal();
    renderApp();
    if (saved) showToast(`Добавлено в «${statusLabel('current', item.category)}»`);
  }

  /* ============================================================
     Обработчики событий
     ============================================================ */

  function handleClick(event) {
    if (event.target.classList && event.target.classList.contains('modal-backdrop')) {
      closeModal();
      return;
    }

    const nav = event.target.closest('[data-nav]');
    if (nav) {
      navigate(nav.dataset.nav);
      return;
    }

    const target = event.target.closest('[data-action]');
    if (!target) return;
    const action = target.dataset.action;
    const id = target.dataset.id;

    switch (action) {
      case 'add': {
        const category = target.dataset.cat || (CATEGORIES[state.view] ? state.view : null);
        const status = target.dataset.status || (CATEGORIES[state.view] ? state.status : 'watched');
        openFormModal({ category, status });
        break;
      }
      case 'open-item':
        openItemModal(id);
        break;
      case 'toggle-fav':
        event.stopPropagation();
        toggleFavorite(id);
        break;
      case 'toggle-detail-fav':
        toggleFavorite(id);
        break;
      case 'set-status':
        setStatus(target.dataset.status);
        break;
      case 'set-genre':
        setGenre(target.dataset.genre);
        break;
      case 'set-view':
        setView(target.dataset.view);
        break;
      case 'toggle-favorite-filter':
        toggleFavoriteFilter();
        break;
      case 'clear-search':
        clearSearch();
        break;
      case 'reset-filters':
        resetFilters();
        break;
      case 'toggle-theme':
        toggleTheme();
        break;
      case 'open-settings':
        openSettingsModal();
        break;
      case 'close-modal':
        closeModal();
        break;
      case 'edit-item':
        openFormModal({ id });
        break;
      case 'delete-item':
        askDelete(id);
        break;
      case 'mark-watched':
        openFormModal({ id, forceWatched: true });
        break;
      case 'mark-current':
        markCurrent(id);
        break;
      case 'form-status':
        setFormStatus(target.dataset.status);
        break;
      case 'clear-rating':
        clearRating();
        break;
      case 'confirm-delete':
        confirmDelete(id);
        break;
      case 'confirm-clear':
        confirmClearAll();
        break;
      case 'confirm-import':
        confirmImport();
        break;
      case 'cover-pick':
        pickCover();
        break;
      case 'cover-remove':
        removeCover();
        break;
      case 'find-poster':
        handleFindPoster();
        break;
      case 'pick-poster':
        pickPoster(target);
        break;
      case 'close-poster-results':
        closePosterResults();
        break;
      case 'theme-choice':
        setTheme(target.dataset.themeChoice);
        break;
      case 'export-data':
        exportData();
        break;
      case 'import-data':
        $('#import-input').click();
        break;
      case 'sync-connect': {
        const tokenInput = $('#sync-token');
        connectSync(tokenInput ? tokenInput.value : '');
        break;
      }
      case 'sync-pull':
        syncPull(true);
        break;
      case 'sync-push':
        syncPush(true);
        break;
      case 'sync-disconnect':
        disconnectSync();
        break;
      case 'clear-data':
        askClearAll();
        break;
      default:
        break;
    }
  }

  function handleInput(event) {
    if (event.target.id === 'search-input') {
      state.search = event.target.value;
      const clear = $('.search-clear');
      if (clear) clear.hidden = !state.search;
      renderResults();
      return;
    }
    if (event.target.closest('form[data-form="item"]')) {
      if (event.target.id === 'form-cover') syncCoverPreview();
      const field = event.target.closest('.field');
      if (field) field.classList.remove('has-error');
    }
  }

  function handleChange(event) {
    if (event.target.id === 'sort-select') {
      const value = event.target.value;
      if (SORT_LABELS[value]) {
        if (state.status === 'watched') prefs.sort = value;
        else prefs.sortList = value;
        persistPrefs();
        renderResults();
      }
      return;
    }
    if (event.target.name === 'category' && event.target.closest('form[data-form="item"]')) {
      updateFormForCategory(event.target.value);
      return;
    }
    if (event.target.name === 'month' && event.target.closest('form[data-form="item"]')) {
      const year = event.target.closest('form').querySelector('[name="year"]');
      if (event.target.value && year && !year.value) year.value = String(CURRENT_YEAR);
      return;
    }
    if (event.target.name === 'rating') {
      updateRatingUI();
    }
  }

  function handleSubmit(event) {
    if (event.target.matches('form[data-form="item"]')) {
      event.preventDefault();
      submitItemForm(event.target);
    }
  }

  function handleKeydown(event) {
    if (event.key === 'Tab' && $('#modal-root').firstElementChild) {
      trapFocus(event);
      return;
    }

    if (event.key === 'Escape') {
      if ($('#modal-root').firstElementChild) {
        event.preventDefault();
        closeModal();
      }
      return;
    }

    const typing = event.target.matches('input, textarea, select, [contenteditable="true"]');
    const modalOpen = Boolean($('#modal-root').firstElementChild);

    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (!modalOpen && CATEGORIES[state.view]) {
        const input = $('#search-input');
        if (input) {
          input.focus();
          input.select();
        }
      }
      return;
    }

    if (!typing && !modalOpen && event.key.toLowerCase() === 'n') {
      event.preventDefault();
      openFormModal({ category: CATEGORIES[state.view] ? state.view : null, status: state.status });
      return;
    }

    if ((event.key === 'Enter' || event.key === ' ') && !typing) {
      const openTarget = event.target.closest('[data-action="open-item"]');
      if (openTarget && !event.target.closest('button')) {
        event.preventDefault();
        openItemModal(openTarget.dataset.id);
      }
    }
  }

  /* ============================================================
     Модальные окна: базовое поведение
     ============================================================ */

  const ACCUSATIVE = { movies: 'фильм', series: 'сериал', anime: 'аниме', books: 'книгу' };
  let lastFocusedElement = null;
  let toastTimer = null;
  let pendingImport = null;

  function openModal(html, options = {}) {
    const root = $('#modal-root');
    if (!root) return;
    const alreadyOpen = Boolean(root.firstElementChild);
    if (!alreadyOpen) {
      lastFocusedElement = document.activeElement;
      const scrollbar = window.innerWidth - document.documentElement.clientWidth;
      if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
      document.body.classList.add('modal-open');
    }
    const size = options.size ? ` ${options.size}` : '';
    const label = escapeAttr(options.ariaLabel || 'Диалог');
    root.innerHTML = `
      <div class="modal-backdrop">
        <section class="modal${size}" role="dialog" aria-modal="true" tabindex="-1" aria-label="${label}">
          ${html}
        </section>
      </div>`;
    const modal = root.querySelector('.modal');
    if (!modal) return;
    const focusTarget = options.initialFocus ? modal.querySelector(options.initialFocus) : modal.querySelector('[data-autofocus]');
    (focusTarget || modal).focus({ preventScroll: true });
  }

  function closeModal() {
    const root = $('#modal-root');
    if (!root || !root.firstElementChild) return;
    root.innerHTML = '';
    document.body.classList.remove('modal-open');
    document.body.style.paddingRight = '';
    const target = lastFocusedElement;
    lastFocusedElement = null;
    if (target && document.contains(target)) {
      requestAnimationFrame(() => {
        try { target.focus({ preventScroll: true }); } catch (e) {}
      });
    }
  }

  function trapFocus(event) {
    const modal = $('#modal-root .modal');
    if (!modal) return;
    const nodes = $$('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', modal)
      .filter((element) => element.offsetParent !== null || element === document.activeElement);
    if (!nodes.length) {
      event.preventDefault();
      modal.focus();
      return;
    }
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (event.shiftKey && (document.activeElement === first || document.activeElement === modal || !modal.contains(document.activeElement))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function modalHead(title) {
    return `
      <div class="modal-head">
        <h2 class="modal-title" id="modal-title">${escapeHtml(title)}</h2>
        <button class="modal-close" type="button" data-action="close-modal" aria-label="Закрыть">${icon('x')}</button>
      </div>`;
  }

  /* ============================================================
     Просмотр записи
     ============================================================ */

  function openItemModal(id) {
    const item = items.find((entry) => entry.id === id);
    if (!item) return;
    const category = CATEGORIES[item.category];
    const cover = coverMarkup(item, 'cover detail-cover');
    const watched = item.status === 'watched';
    const rating = item.rating != null
      ? `<div class="fact"><div class="fact-label">Оценка</div><div class="fact-value">${icon('star')}${item.rating} / 10</div></div>`
      : `<div class="fact"><div class="fact-label">Оценка</div><div class="fact-value is-muted">Без оценки</div></div>`;
    const dateFact = watched
      ? `<div class="fact"><div class="fact-label">Просмотрено</div><div class="fact-value${item.year ? '' : ' is-muted'}">${item.year ? escapeHtml(formatMonthYear(item.month, item.year)) : 'Дата не указана'}</div></div>`
      : '';
    const genres = item.genres.length
      ? `<div class="detail-chips">${item.genres.map((genre) => `<span class="detail-chip">${escapeHtml(genre)}</span>`).join('')}</div>`
      : '';
    const author = item.category === 'books' && item.author
      ? `<div class="detail-author">${escapeHtml(item.author)}</div>`
      : '';
    const reviewLabel = watched ? 'Рецензия' : 'Заметка';
    const review = item.review
      ? `<div class="review-text">${escapeHtml(item.review)}</div>`
      : `<div class="review-empty">${watched ? 'Без рецензии' : 'Без заметки'}</div>`;
    const updated = item.updatedAt && formatFullDate(item.updatedAt) !== formatFullDate(item.createdAt)
      ? ` · изменено ${formatFullDate(item.updatedAt)}`
      : '';
    const progressFact = item.status === 'current' && item.progress
      ? `<div class="fact"><div class="fact-label">Прогресс</div><div class="fact-value">${escapeHtml(item.progress)}</div></div>`
      : '';
    const facts = watched
      ? `<div class="detail-facts">${rating}${dateFact}</div>`
      : progressFact
        ? `<div class="detail-facts">${progressFact}</div>`
        : '';
    const favLabel = item.favorite ? 'В избранном' : 'В избранное';
    const doneLabel = item.category === 'books' ? 'Прочитал' : 'Посмотрел';
    const startLabel = statusLabel('current', item.category);
    const actions = watched
      ? `<button class="btn btn-primary" type="button" data-action="edit-item" data-id="${escapeAttr(item.id)}">${icon('pencil')}Изменить</button>`
      : `<button class="btn btn-secondary" type="button" data-action="edit-item" data-id="${escapeAttr(item.id)}">${icon('pencil')}Изменить</button>
         ${item.status === 'planned' ? `<button class="btn btn-secondary" type="button" data-action="mark-current" data-id="${escapeAttr(item.id)}">${icon('play')}${startLabel}</button>` : ''}
         <button class="btn btn-primary" type="button" data-action="mark-watched" data-id="${escapeAttr(item.id)}">${icon('check')}${doneLabel}</button>`;

    const html = `
      ${modalHead(category.singular)}
      <div class="modal-body">
        <div class="detail-top">
          <div class="cover detail-cover" style="${cover.style}">
            ${cover.inner}
            <span class="cover-watermark">${icon(category.icon)}</span>
          </div>
          <div class="detail-info">
            <div class="detail-eyebrow tint-${item.category}">${statusLabel(item.status, item.category)}</div>
            <h2 class="detail-title">${escapeHtml(item.title)}</h2>
            ${author}
            ${genres}
            ${facts}
            <button class="detail-fav${item.favorite ? ' is-active' : ''}" type="button" data-action="toggle-detail-fav" data-id="${escapeAttr(item.id)}" aria-pressed="${item.favorite}">
              ${icon('heart')}<span>${favLabel}</span>
            </button>
          </div>
        </div>
        <div class="review-block">
          <div class="review-label">${icon('quote')}${reviewLabel}</div>
          ${review}
        </div>
        <div class="detail-foot-meta">Добавлено ${formatFullDate(item.createdAt)}${updated}</div>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost detail-delete" type="button" data-action="delete-item" data-id="${escapeAttr(item.id)}">${icon('trash')}<span>Удалить</span></button>
        <span class="spacer"></span>
        ${actions}
      </div>`;
    openModal(html, { size: 'modal-lg', ariaLabel: item.title });
  }

  /* ============================================================
     Форма добавления и редактирования
     ============================================================ */

  function genreOptionsHTML(category) {
    const set = new Set(CATEGORIES[category].genres);
    items.filter((item) => item.category === category).forEach((item) => {
      item.genres.forEach((genre) => set.add(genre));
    });
    return Array.from(set).map((genre) => `<option value="${escapeAttr(genre)}"></option>`).join('');
  }

  function formHTML(options) {
    const { existing, category, status, month, year } = options;
    const isEdit = Boolean(existing);
    const formTitle = isEdit ? `Редактировать ${ACCUSATIVE[category]}` : CATEGORIES[category].formTitle;
    const watched = status === 'watched';
    const current = status === 'current';
    const progressValue = existing ? existing.progress : '';
    const progressPlaceholder = progressPlaceholderFor(category);
    const titleValue = existing ? existing.title : '';
    const genresValue = existing ? existing.genres.join(', ') : '';
    const authorValue = existing ? existing.author : '';
    const reviewValue = existing ? existing.review : '';
    const coverValue = existing ? existing.cover : '';
    const ratingValue = existing ? existing.rating : null;
    const monthValue = month || '';
    const yearValue = year || '';

    const categoryOptions = CATEGORY_ORDER.map((key) => `<option value="${key}"${key === category ? ' selected' : ''}>${CATEGORIES[key].label}</option>`).join('');
    const monthOptions = '<option value="">Месяц</option>' + MONTHS.map((name, index) => `<option value="${index + 1}"${Number(monthValue) === index + 1 ? ' selected' : ''}>${name}</option>`).join('');
    const ratingDots = Array.from({ length: 10 }, (_, index) => {
      const value = index + 1;
      const filled = ratingValue != null && value <= ratingValue;
      return `<label class="rating-dot${filled ? ' is-filled' : ''}"><input type="radio" name="rating" value="${value}"${ratingValue === value ? ' checked' : ''}><span>${value}</span></label>`;
    }).join('');

    const reviewLabel = watched ? 'Рецензия' : 'Заметка';
    const reviewPlaceholder = watched
      ? 'Что запомнилось? Пара слов о впечатлениях…'
      : current
        ? (category === 'books'
          ? 'Как идёт чтение? Пара слов о впечатлениях…'
          : 'Как идёт просмотр? Пара слов о впечатлениях…')
        : 'Почему хочется посмотреть? Можно оставить заметку…';
    const genrePlaceholder = `Например, ${CATEGORIES[category].genres[0].toLowerCase()}, ${CATEGORIES[category].genres[1].toLowerCase()}`;

    return `
      ${modalHead(formTitle)}
      <div class="modal-body">
        <form class="form" id="item-form" data-form="item" data-edit="${isEdit}" data-id="${existing ? escapeAttr(existing.id) : ''}" novalidate>
          <div class="field" id="field-title">
            <label for="form-title">Название</label>
            <input class="input" id="form-title" name="title" type="text" maxlength="200" value="${escapeAttr(titleValue)}" placeholder="Например, Интерстеллар" autocomplete="off" data-autofocus aria-required="true">
            <span class="field-error">Введите название</span>
          </div>

          <div class="field-row field-row-wide">
            <div class="field">
              <label for="form-category">Раздел</label>
              <div class="select-wrap form-select">
                <select class="select" id="form-category" name="category">${categoryOptions}</select>
                ${icon('chevron-down')}
              </div>
            </div>
            <div class="field form-status">
              <span class="field-label" id="form-status-label">Статус</span>
              <div class="segmented" role="group" aria-labelledby="form-status-label">
                <button type="button" data-action="form-status" data-status="watched" class="${watched ? 'active' : ''}" aria-pressed="${watched}">${statusShortLabel('watched', category)}</button>
                <button type="button" data-action="form-status" data-status="current" class="${current ? 'active' : ''}" aria-pressed="${current}">${statusShortLabel('current', category)}</button>
                <button type="button" data-action="form-status" data-status="planned" class="${!watched && !current ? 'active' : ''}" aria-pressed="${!watched && !current}">В планах</button>
              </div>
              <input type="hidden" name="status" value="${status}">
            </div>
          </div>

          <div class="field only-current" id="field-progress"${current ? '' : ' hidden'}>
            <label for="form-progress">Прогресс</label>
            <input class="input" id="form-progress" name="progress" type="text" maxlength="120" value="${escapeAttr(progressValue)}" placeholder="${escapeAttr(progressPlaceholder)}" autocomplete="off">
            <p class="field-hint">Необязательно. Например, сезон и серия или страница.</p>
          </div>

          <div class="only-watched"${watched ? '' : ' hidden'}>
            <div class="field">
              <div class="rating-top">
                <span class="field-label">Оценка</span>
                <span class="rating-value" id="rating-value">${ratingValue != null ? `${ratingValue} из 10` : 'Без оценки'}</span>
              </div>
              <div class="rating-picker" role="radiogroup" aria-label="Оценка от 1 до 10">${ratingDots}</div>
              <button type="button" class="rating-clear" data-action="clear-rating">Без оценки</button>
            </div>
            <div class="field" id="field-date" style="margin-top:16px">
              <label for="form-month">Когда посмотрел</label>
              <div class="date-row">
                <div class="select-wrap form-select">
                  <select class="select" id="form-month" name="month" aria-label="Месяц">${monthOptions}</select>
                  ${icon('chevron-down')}
                </div>
                <input class="input input-year" id="form-year" name="year" type="number" min="1900" max="${CURRENT_YEAR}" step="1" value="${yearValue ? escapeAttr(yearValue) : ''}" placeholder="${CURRENT_YEAR}" aria-label="Год" inputmode="numeric">
              </div>
              <p class="field-hint">Необязательно. Можно указать только год.</p>
              <span class="field-error">Укажите год от 1900 до ${CURRENT_YEAR}</span>
            </div>
          </div>

          <div class="field">
            <label for="form-genres">Жанры</label>
            <input class="input" id="form-genres" name="genres" type="text" list="genre-suggestions" value="${escapeAttr(genresValue)}" placeholder="${escapeAttr(genrePlaceholder)}" autocomplete="off">
            <datalist id="genre-suggestions">${genreOptionsHTML(category)}</datalist>
            <p class="field-hint">Необязательно. Несколько жанров — через запятую.</p>
          </div>

          <div class="field only-books"${category === 'books' ? '' : ' hidden'}>
            <label for="form-author">Автор</label>
            <input class="input" id="form-author" name="author" type="text" maxlength="120" value="${escapeAttr(authorValue)}" placeholder="Например, Виктор Гюго" autocomplete="off">
          </div>

          <div class="field">
            <label for="form-review" id="form-review-label">${reviewLabel}</label>
            <textarea class="textarea" id="form-review" name="review" maxlength="5000" placeholder="${escapeAttr(reviewPlaceholder)}">${escapeHtml(reviewValue)}</textarea>
          </div>

          <div class="field">
            <span class="field-label">Обложка</span>
            <div class="cover-field">
              <div class="cover-preview${coverValue ? ' has-image' : ''}" id="cover-preview">
                <span class="cover-preview-empty">${icon('image')}</span>
                ${coverValue ? `<img src="${escapeAttr(coverValue)}" alt="Предпросмотр обложки">` : ''}
              </div>
              <div class="cover-actions">
                <button type="button" class="btn btn-secondary btn-sm" data-action="cover-pick">${icon('image')}Выбрать фото</button>
                <button type="button" class="btn btn-secondary btn-sm" data-action="find-poster">${icon('search')}По названию</button>
                <button type="button" class="btn btn-ghost btn-sm cover-remove" data-action="cover-remove"${coverValue ? '' : ' hidden'}>Убрать</button>
              </div>
            </div>
            <div class="poster-box" id="poster-box" hidden>
              <div class="poster-box-head">
                <span class="poster-box-title" id="poster-box-title">Подбор по названию</span>
                <button type="button" class="poster-box-close" data-action="close-poster-results">Скрыть</button>
              </div>
              <div class="poster-results" id="poster-results"></div>
            </div>
            <p class="field-hint">Фото с телефона, поиск по названию или ссылка в «Дополнительно». Без обложки — градиент с первой буквой.</p>
          </div>

          <details class="form-extra">
            <summary>${icon('chevron-down')}Дополнительно</summary>
            <div class="field">
              <label for="form-cover">Ссылка на обложку</label>
              <input class="input" id="form-cover" name="cover" type="url" value="${escapeAttr(coverValue)}" placeholder="https://…" autocomplete="off">
              <p class="field-hint">Необязательно. Подойдёт прямая ссылка на изображение.</p>
            </div>
          </details>
        </form>
      </div>
      <div class="modal-foot">
        <button class="btn btn-ghost" type="button" data-action="close-modal">Отмена</button>
        <span class="spacer"></span>
        <button class="btn btn-primary" type="submit" form="item-form">${icon('check')}Сохранить</button>
      </div>`;
  }

  function openFormModal({ id = null, category = null, status = null, forceWatched = false } = {}) {
    const existing = id ? items.find((item) => item.id === id) : null;
    if (id && !existing) return;
    const categoryKey = existing ? existing.category : (CATEGORIES[category] ? category : 'movies');
    let formStatus = existing ? existing.status : (STATUS_ORDER.includes(status) ? status : 'watched');
    if (forceWatched) formStatus = 'watched';

    let month = existing ? existing.month : (formStatus === 'watched' ? new Date().getMonth() + 1 : null);
    let year = existing ? existing.year : (formStatus === 'watched' ? CURRENT_YEAR : null);
    if (forceWatched && existing && !existing.year) {
      month = new Date().getMonth() + 1;
      year = CURRENT_YEAR;
    }

    const formTitle = existing ? `Редактировать ${ACCUSATIVE[categoryKey]}` : CATEGORIES[categoryKey].formTitle;
    openModal(formHTML({
      existing,
      category: categoryKey,
      status: formStatus,
      month,
      year
    }), {
      ariaLabel: formTitle,
      initialFocus: '#form-title'
    });
  }

  function progressPlaceholderFor(category) {
    if (category === 'books') return 'Например, стр. 214 из 640';
    if (category === 'anime') return 'Например, 12 серия из 24';
    return 'Например, 2 сезон, 4 серия';
  }

  function setFormStatus(status) {
    const form = $('#item-form');
    if (!form || !STATUS_ORDER.includes(status)) return;
    const category = form.querySelector('[name="category"]')?.value || 'movies';
    const hidden = form.querySelector('input[name="status"]');
    if (hidden) hidden.value = status;
    $$('.form-status button', form).forEach((button) => {
      const active = button.dataset.status === status;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    const watchedBlock = form.querySelector('.only-watched');
    if (watchedBlock) watchedBlock.hidden = status !== 'watched';
    const progressBlock = form.querySelector('.only-current');
    if (progressBlock) progressBlock.hidden = status !== 'current';
    const reviewLabel = form.querySelector('#form-review-label');
    if (reviewLabel) reviewLabel.textContent = status === 'watched' ? 'Рецензия' : 'Заметка';
    const review = form.querySelector('#form-review');
    if (review) {
      review.placeholder = status === 'watched'
        ? 'Что запомнилось? Пара слов о впечатлениях…'
        : status === 'current'
          ? (category === 'books' ? 'Как идёт чтение? Пара слов о впечатлениях…' : 'Как идёт просмотр? Пара слов о впечатлениях…')
          : 'Почему хочется посмотреть? Можно оставить заметку…';
    }
    if (status === 'watched') {
      const month = form.querySelector('[name="month"]');
      const year = form.querySelector('[name="year"]');
      if (month && !month.value) month.value = String(new Date().getMonth() + 1);
      if (year && !year.value) year.value = String(CURRENT_YEAR);
    }
  }

  function clearRating() {
    const form = $('#item-form');
    if (!form) return;
    $$('input[name="rating"]', form).forEach((input) => { input.checked = false; });
    updateRatingUI();
  }

  function updateRatingUI() {
    const form = $('#item-form');
    if (!form) return;
    const checked = form.querySelector('input[name="rating"]:checked');
    const value = checked ? Number(checked.value) : null;
    $$('.rating-dot', form).forEach((label) => {
      const input = label.querySelector('input');
      const dotValue = Number(input.value);
      label.classList.toggle('is-filled', value != null && dotValue <= value);
    });
    const output = $('#rating-value', form);
    if (output) output.textContent = value != null ? `${value} из 10` : 'Без оценки';
  }

  function updateFormForCategory(category) {
    if (!CATEGORIES[category]) return;
    const form = $('#item-form');
    if (!form) return;
    const isEdit = form.dataset.edit === 'true';
    const heading = $('#modal-title');
    if (heading) heading.textContent = isEdit ? `Редактировать ${ACCUSATIVE[category]}` : CATEGORIES[category].formTitle;
    const modal = $('#modal-root .modal');
    if (modal && heading) modal.setAttribute('aria-label', heading.textContent);
    const authorField = form.querySelector('.only-books');
    if (authorField) authorField.hidden = category !== 'books';
    const datalist = $('#genre-suggestions');
    if (datalist) datalist.innerHTML = genreOptionsHTML(category);
    const genreInput = form.querySelector('[name="genres"]');
    if (genreInput) {
      const suggestions = CATEGORIES[category].genres;
      genreInput.placeholder = `Например, ${suggestions[0].toLowerCase()}, ${suggestions[1].toLowerCase()}`;
    }
    const progressInput = form.querySelector('[name="progress"]');
    if (progressInput) progressInput.placeholder = progressPlaceholderFor(category);
  }

  function submitItemForm(form) {
    const titleInput = form.querySelector('[name="title"]');
    const title = String(titleInput.value || '').trim();
    const titleField = $('#field-title');
    if (!title) {
      if (titleField) titleField.classList.add('has-error');
      titleInput.focus();
      return;
    }
    if (titleField) titleField.classList.remove('has-error');

    const category = form.querySelector('[name="category"]').value;
    const rawStatus = form.querySelector('[name="status"]').value;
    const status = STATUS_ORDER.includes(rawStatus) ? rawStatus : 'watched';
    const ratingInput = form.querySelector('input[name="rating"]:checked');
    const rating = status === 'watched' && ratingInput ? Number(ratingInput.value) : null;

    let month = null;
    let year = null;
    if (status === 'watched') {
      const monthSelect = form.querySelector('[name="month"]');
      const yearInput = form.querySelector('[name="year"]');
      month = Number(monthSelect.value) || null;
      const yearRaw = String(yearInput.value || '').trim();
      const yearNumber = yearRaw ? Number(yearRaw) : null;
      const dateField = $('#field-date');
      if (yearRaw && (!Number.isInteger(yearNumber) || yearNumber < 1900 || yearNumber > CURRENT_YEAR)) {
        if (dateField) dateField.classList.add('has-error');
        yearInput.focus();
        return;
      }
      if (dateField) dateField.classList.remove('has-error');
      year = yearNumber;
      if (month && !year) year = CURRENT_YEAR;
      if (!year) month = null;
    }

    const progress = status === 'current'
      ? String(form.querySelector('[name="progress"]').value || '').trim().slice(0, 120)
      : '';

    const coverInput = form.querySelector('[name="cover"]');
    const coverRaw = String(coverInput.value || '').trim();
    if (coverRaw && !validCover(coverRaw)) {
      showToast(/^data:/i.test(coverRaw)
        ? 'Фото получилось слишком большим — попробуйте другое'
        : 'Ссылка на обложку должна начинаться с http:// или https://');
      coverInput.focus();
      return;
    }

    const now = new Date().toISOString();
    const existing = form.dataset.id ? items.find((item) => item.id === form.dataset.id) : null;
    const values = {
      title,
      category,
      status,
      genres: normalizeGenres(form.querySelector('[name="genres"]').value),
      rating,
      progress,
      month,
      year,
      author: category === 'books' ? String(form.querySelector('[name="author"]').value || '').trim().slice(0, 120) : '',
      review: String(form.querySelector('[name="review"]').value || '').trim().slice(0, 5000),
      cover: validCover(coverRaw),
      updatedAt: now
    };

    if (existing) {
      Object.assign(existing, values);
    } else {
      items.unshift({
        id: uid(),
        ...values,
        favorite: false,
        createdAt: now
      });
    }

    const saved = persistItems();
    closeModal();

    if (CATEGORIES[state.view] && category !== state.view) {
      state.view = category;
      state.search = '';
      state.genre = 'all';
      state.favoriteOnly = false;
    }
    if (CATEGORIES[state.view]) {
      state.status = status;
      state.genre = 'all';
    }
    renderApp();

    if (saved) {
      showToast(existing ? 'Изменения сохранены' : `Добавлено в «${statusLabel(status, category)}»`);
    }
  }

  /* ============================================================
     Обложка: фото с устройства
     ============================================================ */

  const COVER_MAX_SIDE = 720;
  const COVER_START_QUALITY = 0.78;

  async function decodeImage(blob, objectUrl) {
    if (typeof createImageBitmap === 'function') {
      try {
        return await createImageBitmap(blob, { imageOrientation: 'from-image' });
      } catch (e) { /*fallback*/ }
    }
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('decode-error'));
      image.src = objectUrl;
    });
  }

  async function compressCover(file) {
    if (!file) return null;
    if (!file.type || !file.type.startsWith('image/')) {
      showToast('Это не похоже на изображение');
      return null;
    }
    if (file.size > 15 * 1024 * 1024) {
      showToast('Фото слишком большое — выберите файл до 15 МБ');
      return null;
    }
    const objectUrl = URL.createObjectURL(file);
    try {
      const bitmap = await decodeImage(file, objectUrl);
      const width = bitmap.naturalWidth || bitmap.width;
      const height = bitmap.naturalHeight || bitmap.height;
      if (!width || !height) throw new Error('bad-size');

      let side = Math.min(COVER_MAX_SIDE, Math.max(width, height));
      let quality = COVER_START_QUALITY;
      for (let attempt = 0; attempt < 6; attempt += 1) {
        const scale = Math.min(1, side / Math.max(width, height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(width * scale));
        canvas.height = Math.max(1, Math.round(height * scale));
        canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        if (dataUrl.length <= COVER_DATA_LIMIT || attempt === 5) return dataUrl;
        side = Math.round(side * 0.8);
        quality = Math.max(0.5, quality - 0.07);
      }
      showToast('Фото получилось слишком большим — попробуйте другое');
      return null;
    } catch (e) {
      showToast('Не удалось обработать это фото. Попробуйте JPEG или PNG.');
      return null;
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  }

  function syncCoverPreview() {
    const preview = $('#cover-preview');
    const coverInput = $('#form-cover');
    if (!preview || !coverInput) return;
    const value = String(coverInput.value || '').trim();
    const valid = Boolean(value) && Boolean(validCover(value));
    preview.classList.toggle('has-image', valid);

    let image = preview.querySelector('img');
    if (valid) {
      if (image) {
        if (image.getAttribute('src') !== value) image.src = value;
      } else {
        preview.insertAdjacentHTML('beforeend', `<img src="${escapeAttr(value)}" alt="Предпросмотр обложки">`);
        image = preview.querySelector('img');
      }
      image.onerror = () => {
        preview.classList.remove('has-image');
        if (image) image.remove();
      };
    } else if (image) {
      image.remove();
    }

    const removeButton = $('.cover-remove');
    if (removeButton) removeButton.hidden = !valid;
  }

  function pickCover() {
    const input = $('#cover-input');
    if (input) input.click();
  }

  function removeCover() {
    const coverInput = $('#form-cover');
    if (!coverInput) return;
    coverInput.value = '';
    coverInput.dispatchEvent(new Event('input', { bubbles: true }));
    syncCoverPreview();
  }

  async function handleCoverFile(event) {
    const input = event.target;
    const file = input.files && input.files[0];
    input.value = '';
    if (!file) return;
    const dataUrl = await compressCover(file);
    if (!dataUrl) return;
    const coverInput = $('#form-cover');
    if (!coverInput || !document.contains(coverInput)) return;
    coverInput.value = dataUrl;
    coverInput.dispatchEvent(new Event('input', { bubbles: true }));
    syncCoverPreview();
    showToast('Обложка добавлена');
  }

  /* ============================================================
     Обложка: подбор по названию
     ============================================================ */

  const POSTER_TIMEOUT = 9000;

  async function fetchJson(url, timeout = POSTER_TIMEOUT) {
    const options = typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function'
      ? { signal: AbortSignal.timeout(timeout) }
      : {};
    const response = await fetch(url, options);
    if (!response.ok) throw new Error('bad-status');
    return response.json();
  }

  function cinemetaToResults(json) {
    return (json.metas || [])
      .filter((meta) => meta.poster)
      .slice(0, 8)
      .map((meta) => ({
        title: meta.name,
        year: meta.releaseInfo || null,
        author: '',
        genres: Array.isArray(meta.genre) ? meta.genre.slice(0, 3) : [],
        poster: String(meta.poster).replace('/small/', '/medium/')
      }));
  }

  async function searchPosters(title, category) {
    const query = encodeURIComponent(title.trim().slice(0, 120));

    if (category === 'books') {
      const results = [];
      const seenTitles = new Set();
      const pushResult = (result) => {
        const key = norm(result.title);
        if (result.poster && validCover(result.poster) && !seenTitles.has(key)) {
          seenTitles.add(key);
          results.push(result);
        }
      };
      try {
        const json = await fetchJson(`https://www.googleapis.com/books/v1/volumes?q=${query}&maxResults=10&printType=books`);
        (json.items || [])
          .filter((entry) => entry.volumeInfo && entry.volumeInfo.imageLinks && entry.volumeInfo.imageLinks.thumbnail)
          .forEach((entry) => {
            const links = entry.volumeInfo.imageLinks;
            const poster = String(links.medium || links.large || links.thumbnail || links.smallThumbnail || '')
              .replace(/^http:\/\//i, 'https://')
              .replace('zoom=1', 'zoom=2')
              .replace('&edge=curl', '');
            pushResult({
              title: entry.volumeInfo.title,
              year: entry.volumeInfo.publishedDate ? Number(String(entry.volumeInfo.publishedDate).slice(0, 4)) || null : null,
              author: (entry.volumeInfo.authors && entry.volumeInfo.authors[0]) || '',
              genres: [],
              poster,
              lang: entry.volumeInfo.language || '',
              score: entry.volumeInfo.language === 'ru' ? 5 : 0
            });
          });
        results.sort((a, b) => (b.score || 0) - (a.score || 0));
      } catch (e) { /* Google Books недоступен — ищем в Open Library */ }

      if (results.length < 3) {
        try {
          const fields = 'title,author_name,first_publish_year,cover_i';
          const settled = await Promise.allSettled([
            fetchJson(`https://openlibrary.org/search.json?q=${query}&limit=10&fields=${fields}`),
            fetchJson(`https://openlibrary.org/search.json?title=${query}&limit=10&fields=${fields}`)
          ]);
          const docs = [];
          const seenDocs = new Set();
          settled.forEach((attempt) => {
            if (attempt.status !== 'fulfilled' || !attempt.value.docs) return;
            attempt.value.docs.forEach((doc) => {
              if (doc.cover_i && !seenDocs.has(doc.cover_i)) {
                seenDocs.add(doc.cover_i);
                docs.push(doc);
              }
            });
          });

          const queryWords = norm(query).split(/\s+/).filter((word) => word.length > 2);
          docs
            .map((doc, index) => {
              const title = doc.title || '';
              const normTitle = norm(title);
              let score = 0;
              if (normTitle === norm(query)) score = 4;
              else if (queryWords.length && queryWords.every((word) => normTitle.includes(word))) score = 3;
              else if (normTitle.includes(norm(query))) score = 2;
              return {
                title,
                year: doc.first_publish_year || null,
                author: (doc.author_name && doc.author_name[0]) || '',
                genres: [],
                poster: `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg`,
                score,
                index
              };
            })
            .filter((result) => validCover(result.poster))
            .sort((a, b) => b.score - a.score || a.index - b.index)
            .slice(0, 8)
            .forEach(pushResult);
        } catch (e) { /* Open Library тоже недоступен */ }
      }

      if (!results.length) throw new Error('no-book-results');
      const top = results.slice(0, 8).map(({ score, index, lang, ...rest }) => rest);
      return { results: top, source: top.some((result) => result.poster.includes('books.google')) ? 'Google Books' : 'Open Library' };
    }

    if (category === 'anime') {
      try {
        const json = await fetchJson(`https://api.jikan.moe/v4/anime?q=${query}&limit=8`);
        const results = (json.data || [])
          .filter((entry) => entry.images && entry.images.jpg && entry.images.jpg.image_url)
          .slice(0, 8)
          .map((entry) => ({
            title: entry.title_english || entry.title,
            year: entry.year || (entry.aired && entry.aired.prop && entry.aired.prop.from && entry.aired.prop.from.year) || null,
            author: '',
            genres: (entry.genres || []).slice(0, 3).map((genre) => genre.name),
            poster: entry.images.jpg.image_url
          }));
        if (results.length) return { results, source: 'MyAnimeList' };
      } catch (e) { /* Jikan может быть недоступен — ищем через Cinemeta */ }
      const fallback = await fetchJson(`https://v3-cinemeta.strem.io/catalog/series/top/search=${query}.json`);
      return { results: cinemetaToResults(fallback), source: 'Cinemeta' };
    }

    const type = category === 'series' ? 'series' : 'movie';
    const json = await fetchJson(`https://v3-cinemeta.strem.io/catalog/${type}/top/search=${query}.json`);
    return { results: cinemetaToResults(json), source: 'Cinemeta' };
  }

  function posterBoxElements() {
    const box = $('#poster-box');
    const results = $('#poster-results');
    const title = $('#poster-box-title');
    if (!box || !results || !title || !document.contains(box)) return null;
    return { box, results, title };
  }

  function closePosterResults() {
    const elements = posterBoxElements();
    if (!elements) return;
    elements.box.hidden = true;
    elements.results.innerHTML = '';
    elements.title.textContent = 'Подбор по названию';
  }

  async function handleFindPoster() {
    const form = $('#item-form');
    if (!form) return;
    const titleInput = form.querySelector('[name="title"]');
    const title = String(titleInput.value || '').trim();
    if (!title) {
      showToast('Сначала введите название');
      titleInput.focus();
      return;
    }
    const category = form.querySelector('[name="category"]')?.value || 'movies';
    const elements = posterBoxElements();
    if (!elements) return;

    elements.box.hidden = false;
    elements.title.textContent = 'Подбор по названию';
    elements.results.innerHTML = '<div class="poster-state">Ищу обложки…</div>';
    titleInput.blur();

    let search;
    try {
      search = await searchPosters(title, category);
    } catch (e) {
      if (!document.contains(elements.box)) return;
      elements.results.innerHTML = /no-book-results/.test(String(e))
        ? '<div class="poster-state">Ничего не нашлось. Попробуйте уточнить название, проверить раскладку или добавьте фото вручную.</div>'
        : '<div class="poster-state">Не удалось получить результаты. Проверьте соединение или добавьте фото вручную.</div>';
      return;
    }
    if (!document.contains(elements.box)) return;

    const results = search.results || [];
    const sourceNote = search.source || 'Cinemeta';

    if (!results.length) {
      elements.results.innerHTML = '<div class="poster-state">Ничего не нашлось. Попробуйте уточнить название или добавьте фото вручную.</div>';
      return;
    }

    elements.title.textContent = `Подбор по названию · ${sourceNote}`;
    elements.results.innerHTML = results.map((result) => `
      <button type="button" class="poster-result" data-action="pick-poster" data-poster="${escapeAttr(result.poster)}" data-author="${escapeAttr(result.author || '')}">
        <span class="poster-thumb"><img src="${escapeAttr(result.poster)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer"></span>
        <span class="poster-main">
          <span class="poster-name">${escapeHtml(truncate(result.title, 60))}</span>
          <span class="poster-meta">${escapeHtml([result.year || '', result.genres[0] || ''].filter(Boolean).join(' · ') || sourceNote)}</span>
        </span>
      </button>`).join('');
  }

  function pickPoster(button) {
    const coverInput = $('#form-cover');
    if (!coverInput) return;
    const poster = String(button.dataset.poster || '');
    if (!poster || !validCover(poster)) {
      showToast('Не удалось получить обложку');
      return;
    }
    coverInput.value = poster;
    coverInput.dispatchEvent(new Event('input', { bubbles: true }));
    syncCoverPreview();
    if (button.dataset.author) {
      const authorInput = $('#form-author');
      if (authorInput && !authorInput.value) authorInput.value = button.dataset.author;
    }
    closePosterResults();
    showToast('Обложка найдена');
  }

  /* ============================================================
     Удаление и очистка
     ============================================================ */

  function truncate(text, max = 52) {
    const value = String(text ?? '');
    return value.length > max ? `${value.slice(0, max - 1).trimEnd()}…` : value;
  }

  function askDelete(id) {
    const item = items.find((entry) => entry.id === id);
    if (!item) return;
    const html = `
      ${modalHead('Удаление')}
      <div class="modal-body">
        <div class="confirm">
          <div class="confirm-icon">${icon('alert')}</div>
          <h2>Удалить «${escapeHtml(truncate(item.title, 64))}»?</h2>
          <p>Запись исчезнет из коллекции. Сразу после удаления действие можно будет отменить.</p>
          <div class="confirm-actions">
            <button class="btn btn-secondary" type="button" data-action="close-modal" data-autofocus>Отмена</button>
            <button class="btn btn-danger" type="button" data-action="confirm-delete" data-id="${escapeAttr(item.id)}">Удалить</button>
          </div>
        </div>
      </div>`;
    openModal(html, { size: 'modal-sm', ariaLabel: 'Удалить запись' });
  }

  function confirmDelete(id) {
    const index = items.findIndex((entry) => entry.id === id);
    if (index < 0) return;
    const removed = items[index];
    items.splice(index, 1);
    const saved = persistItems();
    closeModal();
    renderApp();
    if (!saved) return;
    showToast(`«${truncate(removed.title, 46)}» удалено`, 'Отменить', () => {
      items.splice(Math.min(index, items.length), 0, removed);
      persistItems();
      renderApp();
      showToast('Запись восстановлена');
    });
  }

  function askClearAll() {
    if (!items.length) {
      showToast('Коллекция уже пуста');
      return;
    }
    const html = `
      ${modalHead('Очистка')}
      <div class="modal-body">
        <div class="confirm">
          <div class="confirm-icon">${icon('trash')}</div>
          <h2>Очистить коллекцию?</h2>
          <p>Будут удалены все записи (${items.length}). Сразу после очистки действие можно будет отменить.</p>
          <div class="confirm-actions">
            <button class="btn btn-secondary" type="button" data-action="close-modal" data-autofocus>Отмена</button>
            <button class="btn btn-danger" type="button" data-action="confirm-clear">Очистить</button>
          </div>
        </div>
      </div>`;
    openModal(html, { size: 'modal-sm', ariaLabel: 'Очистить коллекцию' });
  }

  function confirmClearAll() {
    const snapshot = items.slice();
    items = [];
    const saved = persistItems();
    closeModal();
    renderApp();
    if (!saved) return;
    showToast('Коллекция очищена', 'Отменить', () => {
      items = snapshot;
      persistItems();
      renderApp();
      showToast('Коллекция восстановлена');
    });
  }

  /* ============================================================
     Настройки, импорт и экспорт
     ============================================================ */

  function formatBytes(bytes) {
    if (bytes < 1024) return `${bytes} Б`;
    const kb = bytes / 1024;
    return `${kb.toFixed(kb < 10 ? 1 : 0).replace('.', ',')} КБ`;
  }

  function settingsSyncBlock() {
    const sync = loadSync();
    if (!sync) {
      return `
        <div class="settings-row">
          <span class="settings-row-icon">${icon('cloud')}</span>
          <div class="settings-row-main">
            <div class="settings-row-title">Синхронизация через GitHub</div>
            <div class="settings-row-sub">Одна коллекция на ПК и iPhone</div>
          </div>
        </div>
        <div class="settings-row">
          <input class="input sync-token" id="sync-token" type="password" placeholder="Токен: ghp_…" autocomplete="off" spellcheck="false" aria-label="Токен GitHub">
          <button class="btn btn-secondary btn-sm" type="button" data-action="sync-connect">Подключить</button>
        </div>
        <div class="settings-row">
          <div class="settings-row-main">
            <a class="sync-link" href="https://github.com/settings/tokens/new?description=%D0%9F%D0%BE%D0%BB%D0%BA%D0%B0%20sync&scopes=gist" target="_blank" rel="noopener">Создать классический токен с правом «gist» ↗</a>
            <div class="settings-row-sub">Токен хранится только на этом устройстве. Коллекция — в тайном гисте вашего аккаунта.</div>
          </div>
        </div>`;
    }

    const stamp = sync.lastSyncAt ? formatFullDate(sync.lastSyncAt) : '—';
    return `
      <div class="settings-row">
        <span class="settings-row-icon">${icon('cloud')}</span>
        <div class="settings-row-main">
          <div class="settings-row-title">Подключено к GitHub</div>
          <div class="settings-row-sub">Последняя синхронизация: ${stamp} · автоматически</div>
        </div>
      </div>
      <div class="settings-row">
        <div class="sync-actions">
          <button class="btn btn-secondary btn-sm" type="button" data-action="sync-pull">Проверить</button>
          <button class="btn btn-secondary btn-sm" type="button" data-action="sync-push">Отправить</button>
          <button class="btn btn-danger-soft btn-sm" type="button" data-action="sync-disconnect">Отключить</button>
        </div>
      </div>
      <div class="settings-row">
        <div class="settings-row-main">
          <div class="settings-row-sub">На другом устройстве откройте «Полку», вставьте этот же токен — и коллекция подтянется сама.</div>
        </div>
      </div>`;
  }

  function openSettingsModal() {
    const count = items.length;
    let size = '0 Б';
    try {
      size = formatBytes(new Blob([JSON.stringify(items)]).size);
    } catch (e) {}

    const themeButtons = [
      ['system', 'Системная', 'monitor'],
      ['light', 'Светлая', 'sun'],
      ['dark', 'Тёмная', 'moon']
    ].map(([value, label, iconName]) => {
      const active = prefs.theme === value;
      return `<button type="button" class="${active ? 'active' : ''}" data-action="theme-choice" data-theme-choice="${value}" aria-pressed="${active}">${icon(iconName)}${label}</button>`;
    }).join('');

    const html = `
      ${modalHead('Настройки')}
      <div class="modal-body">
        <div class="settings-section">
          <div class="settings-title">Оформление</div>
          <div class="settings-card">
            <div class="settings-row">
              <span class="settings-row-icon">${icon('sun')}</span>
              <div class="settings-row-main">
                <div class="settings-row-title">Тема</div>
                <div class="settings-row-sub">Светлая, тёмная или как в системе</div>
              </div>
            </div>
            <div class="settings-row">
              <div class="segmented theme-seg" role="group" aria-label="Тема оформления">${themeButtons}</div>
            </div>
          </div>
        </div>

        <div class="settings-section">
          <div class="settings-title">Синхронизация</div>
          <div class="settings-card">
            ${settingsSyncBlock()}
          </div>
        </div>

        <div class="settings-section">
          <div class="settings-title">Данные</div>
          <div class="settings-card">
            <div class="settings-row">
              <span class="settings-row-icon">${icon('download')}</span>
              <div class="settings-row-main">
                <div class="settings-row-title">Экспорт коллекции</div>
                <div class="settings-row-sub">Скачать резервную копию в JSON</div>
              </div>
              <button class="btn btn-secondary btn-sm" type="button" data-action="export-data">Экспорт</button>
            </div>
            <div class="settings-row">
              <span class="settings-row-icon">${icon('upload')}</span>
              <div class="settings-row-main">
                <div class="settings-row-title">Импорт коллекции</div>
                <div class="settings-row-sub">Заменить данные из файла</div>
              </div>
              <button class="btn btn-secondary btn-sm" type="button" data-action="import-data">Импорт</button>
            </div>
            <div class="settings-row settings-danger">
              <span class="settings-row-icon">${icon('trash')}</span>
              <div class="settings-row-main">
                <div class="settings-row-title">Очистить коллекцию</div>
                <div class="settings-row-sub">Удалить все записи</div>
              </div>
              <button class="btn btn-danger-soft btn-sm" type="button" data-action="clear-data"${count ? '' : ' disabled'}>Очистить</button>
            </div>
          </div>
        </div>

        <div class="app-about">
          Полка · ${count} ${plural(count, 'запись', 'записи', 'записей')} · ${size}<br>
          ${loadSync() ? 'Синхронизация с GitHub включена.' : 'Данные хранятся только в этом браузере.'}
        </div>
      </div>
      <div class="modal-foot">
        <span class="spacer"></span>
        <button class="btn btn-primary" type="button" data-action="close-modal">Готово</button>
      </div>`;
    openModal(html, { ariaLabel: 'Настройки' });
  }

  function exportData() {
    try {
      const payload = {
        app: 'polka',
        version: 1,
        exportedAt: new Date().toISOString(),
        items
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      const date = new Date().toISOString().slice(0, 10);
      link.href = url;
      link.download = `polka-backup-${date}.json`;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1200);
      showToast('Резервная копия скачана');
    } catch (e) {
      showToast('Не удалось создать файл экспорта');
    }
  }

  async function handleImportFile(event) {
    const input = event.target;
    const file = input.files && input.files[0];
    input.value = '';
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) {
      showToast('Файл слишком большой — максимум 8 МБ');
      return;
    }
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const list = Array.isArray(parsed) ? parsed : (parsed && Array.isArray(parsed.items) ? parsed.items : null);
      if (!list) throw new Error('bad-format');
      const seen = new Set();
      const imported = list.map(sanitizeItem).filter(Boolean).map((item) => {
        if (seen.has(item.id)) item.id = uid();
        seen.add(item.id);
        return item;
      });
      if (!imported.length) throw new Error('empty');
      pendingImport = imported;

      const html = `
        ${modalHead('Импорт')}
        <div class="modal-body">
          <div class="confirm">
            <div class="confirm-icon">${icon('upload')}</div>
            <h2>Импортировать ${imported.length} ${plural(imported.length, 'запись', 'записи', 'записей')}?</h2>
            <p>Текущая коллекция (${items.length} ${plural(items.length, 'запись', 'записи', 'записей')}) будет заменена. Это действие нельзя отменить.</p>
            <div class="confirm-actions">
              <button class="btn btn-secondary" type="button" data-action="close-modal" data-autofocus>Отмена</button>
              <button class="btn btn-primary" type="button" data-action="confirm-import">Импортировать</button>
            </div>
          </div>
        </div>`;
      openModal(html, { size: 'modal-sm', ariaLabel: 'Импорт коллекции' });
    } catch (e) {
      showToast('Не удалось прочитать файл. Нужен JSON, созданный в «Полке».');
    }
  }

  function confirmImport() {
    if (!pendingImport || !pendingImport.length) return;
    const imported = pendingImport;
    pendingImport = null;
    items = imported;
    const saved = persistItems();
    state.view = 'overview';
    state.status = 'watched';
    state.search = '';
    state.genre = 'all';
    state.favoriteOnly = false;
    closeModal();
    renderApp();
    if (saved) showToast(`Импортировано ${items.length} ${plural(items.length, 'запись', 'записи', 'записей')}`);
  }

  /* ============================================================
     Синхронизация через GitHub Gist
     ============================================================ */

  const SYNC_KEY = 'polka.sync.v1';
  const SYNC_FILE = 'polka-data.json';
  let syncTimer = null;
  let syncBusy = false;

  function loadSync() {
    try {
      const raw = JSON.parse(localStorage.getItem(SYNC_KEY) || 'null');
      if (!raw || typeof raw !== 'object' || !raw.token || !raw.gistId) return null;
      return {
        token: String(raw.token),
        gistId: String(raw.gistId),
        auto: raw.auto !== false,
        lastSyncAt: raw.lastSyncAt || null,
        lastLocalChangeAt: raw.lastLocalChangeAt || null
      };
    } catch (e) {
      return null;
    }
  }

  function saveSync(sync) {
    try {
      if (sync) localStorage.setItem(SYNC_KEY, JSON.stringify(sync));
      else localStorage.removeItem(SYNC_KEY);
    } catch (e) { /* noop */ }
  }

  async function ghApi(path, options = {}) {
    const sync = loadSync();
    const response = await fetch(`https://api.github.com${path}`, {
      method: options.method || 'GET',
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${sync.token}`,
        'Content-Type': 'application/json'
      },
      body: options.body ? JSON.stringify(options.body) : undefined
    });
    if (!response.ok) {
      const error = new Error(`github-${response.status}`);
      error.status = response.status;
      throw error;
    }
    return response.json();
  }

  function syncPayload() {
    return {
      app: 'polka',
      version: 1,
      exportedAt: new Date().toISOString(),
      items
    };
  }

  async function connectSync(tokenRaw) {
    const token = String(tokenRaw || '').trim();
    if (token.length < 20) {
      showToast('Вставьте токен GitHub с доступом к gist');
      return;
    }
    saveSync({ token, gistId: '', auto: true, lastSyncAt: null, lastLocalChangeAt: null });
    try {
      const user = await ghApi('/user');
      const gists = await ghApi('/gists?per_page=100');
      const existing = (Array.isArray(gists) ? gists : []).find((gist) => gist.files && gist.files[SYNC_FILE]);
      const sync = loadSync();

      if (existing) {
        sync.gistId = existing.id;
        saveSync(sync);
        if (!items.length) {
          await syncPull(true);
        } else {
          const remoteStamp = (() => {
            try { return JSON.parse(existing.files[SYNC_FILE].content).exportedAt || null; } catch (e) { return null; }
          })();
          sync.lastSyncAt = remoteStamp;
          saveSync(sync);
          showToast(`Подключено: ${user.login}. Данные на устройстве сохранены.`);
        }
      } else {
        const payload = syncPayload();
        const gist = await ghApi('/gists', {
          method: 'POST',
          body: {
            description: 'Полка — синхронизация коллекции',
            public: false,
            files: { [SYNC_FILE]: { content: JSON.stringify(payload) } }
          }
        });
        sync.gistId = gist.id;
        sync.lastSyncAt = payload.exportedAt;
        saveSync(sync);
        showToast(`Синхронизация подключена: ${user.login}`);
      }
    } catch (e) {
      saveSync(null);
      showToast('Не удалось подключиться. Проверьте соединение и токен (нужен классический токен с правом «gist»).');
    }
    if (document.querySelector('.modal')) openSettingsModal();
  }

  function disconnectSync() {
    saveSync(null);
    showToast('Синхронизация отключена. Данные остались на устройстве.');
    if (document.querySelector('.modal')) openSettingsModal();
  }

  async function syncPush(manual = false) {
    const sync = loadSync();
    if (!sync || !sync.gistId || syncBusy) return;
    syncBusy = true;
    try {
      const payload = syncPayload();
      await ghApi(`/gists/${sync.gistId}`, {
        method: 'PATCH',
        body: { files: { [SYNC_FILE]: { content: JSON.stringify(payload) } } }
      });
      sync.lastSyncAt = payload.exportedAt;
      saveSync(sync);
      if (manual) showToast('Коллекция отправлена на сервер');
    } catch (e) {
      if (manual) showToast('Не удалось отправить данные. Проверьте соединение и токен.');
    } finally {
      syncBusy = false;
    }
    if (manual && document.querySelector('.modal')) openSettingsModal();
  }

  async function syncPull(manual = false) {
    const sync = loadSync();
    if (!sync || !sync.gistId || syncBusy) return;
    syncBusy = true;
    try {
      const gist = await ghApi(`/gists/${sync.gistId}`);
      const file = gist.files && gist.files[SYNC_FILE];
      if (!file || !file.content) throw new Error('no-file');
      const parsed = JSON.parse(file.content);
      const remoteStamp = parsed.exportedAt || new Date().toISOString();
      if (!manual && sync.lastSyncAt && remoteStamp <= sync.lastSyncAt) return;

      const list = Array.isArray(parsed) ? parsed : (parsed && Array.isArray(parsed.items) ? parsed.items : null);
      if (!list) throw new Error('bad-format');
      const seen = new Set();
      const imported = list.map(sanitizeItem).filter(Boolean).map((item) => {
        if (seen.has(item.id)) item.id = uid();
        seen.add(item.id);
        return item;
      });
      if (!imported.length) throw new Error('empty');

      items = imported;
      try { localStorage.setItem(ITEMS_KEY, JSON.stringify(items)); } catch (e) { /* noop */ }
      const fresh = loadSync();
      fresh.lastSyncAt = remoteStamp;
      saveSync(fresh);

      state.view = 'overview';
      state.status = 'watched';
      state.search = '';
      state.genre = 'all';
      state.favoriteOnly = false;
      renderApp();
      showToast(manual ? 'Загружено с сервера' : 'Коллекция обновлена с другого устройства');
    } catch (e) {
      if (manual) showToast('Не удалось загрузить данные. Проверьте соединение и токен.');
    } finally {
      syncBusy = false;
    }
    if (manual && document.querySelector('.modal')) openSettingsModal();
  }

  function scheduleSyncPush() {
    const sync = loadSync();
    if (!sync || !sync.auto || !sync.gistId) return;
    sync.lastLocalChangeAt = new Date().toISOString();
    saveSync(sync);
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => {
      const current = loadSync();
      if (current && current.auto && current.gistId && (!current.lastSyncAt || (current.lastLocalChangeAt && current.lastLocalChangeAt > current.lastSyncAt))) {
        syncPush(false);
      }
    }, 2500);
  }

  function autoSyncOnStart() {
    const sync = loadSync();
    if (!sync || !sync.auto || !sync.gistId) return;
    if (sync.lastLocalChangeAt && sync.lastSyncAt && sync.lastLocalChangeAt > sync.lastSyncAt) {
      syncPush(false);
    } else {
      syncPull(false);
    }
  }

  /* ============================================================
     Тост
     ============================================================ */

  function hideToast() {
    clearTimeout(toastTimer);
    toastTimer = null;
    const root = $('#toast-root');
    if (root) root.innerHTML = '';
  }

  function showToast(message, actionLabel = '', action = null, duration = 5200) {
    const root = $('#toast-root');
    if (!root) return;
    clearTimeout(toastTimer);
    root.innerHTML = `
      <div class="toast">
        <span class="toast-message">${escapeHtml(message)}</span>
        ${actionLabel ? `<button class="toast-action" type="button">${escapeHtml(actionLabel)}</button>` : ''}
      </div>`;
    const button = root.querySelector('.toast-action');
    if (button) {
      button.addEventListener('click', () => {
        hideToast();
        if (typeof action === 'function') action();
      });
    }
    toastTimer = setTimeout(hideToast, duration);
  }

  /* ============================================================
     Запуск
     ============================================================ */

  function init() {
    items = loadItems();
    prefs = loadPrefs();
    applyTheme();

    document.addEventListener('click', handleClick);
    document.addEventListener('input', handleInput);
    document.addEventListener('change', handleChange);
    document.addEventListener('submit', handleSubmit);
    document.addEventListener('keydown', handleKeydown);

    const importInput = $('#import-input');
    if (importInput) importInput.addEventListener('change', handleImportFile);

    const coverInput = $('#cover-input');
    if (coverInput) coverInput.addEventListener('change', handleCoverFile);

    document.addEventListener('error', (event) => {
      const target = event.target;
      if (target && target.matches && target.matches('img.cover-img')) target.remove();
    }, true);

    renderApp();
    autoSyncOnStart();
  }

  init();

})();
