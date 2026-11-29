(() => {
  'use strict';

  /* ============================================================
     Константы
     ============================================================ */

  const CATEGORY_ORDER = ['movies', 'series', 'cartoons', 'anime', 'books'];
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
      genres: ['Драма', 'Комедия', 'Триллер', 'Фантастика', 'Боевик', 'Мелодрама', 'Детектив', 'Ужасы', 'Приключения', 'Анимация', 'Криминал', 'Биография'],
      defaultKind: 'movie'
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
      genres: ['Драма', 'Комедия', 'Триллер', 'Фантастика', 'Детектив', 'Криминал', 'Мелодрама', 'Документальный', 'Фэнтези', 'Исторический'],
      defaultKind: 'series'
    },
    cartoons: {
      label: 'Мульты',
      singular: 'Мультфильм',
      icon: 'cartoon',
      addLabel: 'Добавить мультфильм',
      formTitle: 'Новый мультфильм',
      emptyWatched: 'Пока нет просмотренных мультов',
      emptyPlanned: 'Пока нет мультов в планах',
      emptyWatchedText: 'Здесь появятся мультфильмы и мультсериалы, которые вы уже посмотрели.',
      emptyPlannedText: 'Добавьте мульты, которые хотите посмотреть, — они будут ждать вас здесь.',
      emptyCurrent: 'Пока нет мультов в работе',
      emptyCurrentText: 'Здесь будут мульты, которые вы смотрите прямо сейчас. Отметите просмотренными — они перейдут в «Посмотрел».',
      genres: ['Анимация', 'Приключения', 'Комедия', 'Семейный', 'Фэнтези', 'Драма', 'Детектив', 'Фантастика', 'Музыкальный', 'Для детей'],
      supportsKind: true,
      defaultKind: 'movie'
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
      genres: ['Сёнэн', 'Сёдзё', 'Исэкай', 'Романтика', 'Фэнтези', 'Комедия', 'Драма', 'Триллер', 'Слайс-оф-лайф', 'Меха', 'Спорт', 'Приключения'],
      supportsKind: true,
      defaultKind: 'series'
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
  const HUE = { movies: 236, series: 278, cartoons: 174, anime: 342, books: 26 };
  const KIND_LABELS = { movie: 'Фильм', series: 'Сериал' };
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

  function supportsKind(categoryKey) {
    return Boolean(CATEGORIES[categoryKey] && CATEGORIES[categoryKey].supportsKind);
  }

  function itemKind(item) {
    if (!item) return null;
    if (item.kind === 'movie' || item.kind === 'series') return item.kind;
    return CATEGORIES[item.category]?.defaultKind || null;
  }

  function itemNoun(item) {
    if (!item) return 'Запись';
    if (item.category === 'cartoons') return itemKind(item) === 'series' ? 'Мультсериал' : 'Мультфильм';
    if (item.category === 'anime') return itemKind(item) === 'movie' ? 'Аниме-фильм' : 'Аниме-сериал';
    return CATEGORIES[item.category].singular;
  }

  function formTitleFor(category, kind, isEdit) {
    if (isEdit) return `Редактировать ${itemNoun({ category, kind })}`;
    if (category === 'cartoons') return kind === 'series' ? 'Новый мультсериал' : 'Новый мультфильм';
    if (category === 'anime') return kind === 'movie' ? 'Новый аниме-фильм' : 'Новый аниме-сериал';
    return CATEGORIES[category].formTitle;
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

    let kind = raw.kind === 'movie' || raw.kind === 'series' ? raw.kind : null;
    if (category === 'movies') kind = 'movie';
    else if (category === 'series') kind = 'series';
    else if (supportsKind(category)) kind = kind || CATEGORIES[category].defaultKind || null;
    else kind = null;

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

    const intInRange = (value, min, max) => {
      const number = Number(value);
      return Number.isInteger(number) && number >= min && number <= max ? number : null;
    };
    const releaseYear = intInRange(raw.releaseYear ?? raw.release_year, 1888, CURRENT_YEAR + 3);
    const runtime = intInRange(raw.runtime, 1, 1200);
    const seasonsCount = intInRange(raw.seasonsCount ?? raw.seasons_count, 0, 100);
    const episodesCount = intInRange(raw.episodesCount ?? raw.episodes_count, 0, 10000);
    const pages = category === 'books' ? intInRange(raw.pages, 1, 20000) : null;

    const seasons = [];
    if (kind === 'series' && Array.isArray(raw.seasons)) {
      const seenNumbers = new Set();
      for (const entry of raw.seasons.slice(0, 100)) {
        if (!entry || typeof entry !== 'object') continue;
        const number = intInRange(entry.number ?? entry.n, 1, 100);
        const seasonRating = intInRange(entry.rating, 1, 10);
        if (!number || !seasonRating || seenNumbers.has(number)) continue;
        seenNumbers.add(number);
        seasons.push({ number, rating: seasonRating });
      }
      seasons.sort((a, b) => a.number - b.number);
    }

    const createdAt = toIsoDate(raw.createdAt) || new Date().toISOString();
    return {
      id: String(raw.id || uid()),
      title,
      category,
      kind,
      status,
      genres,
      rating,
      review: String(raw.review ?? '').trim().slice(0, 5000),
      progress: status === 'current' ? String(raw.progress ?? '').trim().slice(0, 120) : '',
      month,
      year,
      releaseYear,
      runtime,
      seasonsCount,
      episodesCount,
      pages,
      seasons,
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
    kind: 'all',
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
      if (supportsKind(category) && state.kind !== 'all' && itemKind(item) !== state.kind) continue;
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
    /* Без даты — в самый конец списка (при обратной сортировке ключ должен быть наименьшим) */
    return item.year ? item.year * 12 + (item.month || 1) : -Infinity;
  }

  function compareNewest(a, b) {
    return new Date(b.createdAt) - new Date(a.createdAt) || a.title.localeCompare(b.title, 'ru');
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
      /* В «Посмотрел» — последние просмотры сверху, старые снизу.
         Записи без даты — в самом конце. */
      result.sort((a, b) => {
        const aKey = watchedKey(a);
        const bKey = watchedKey(b);
        if (aKey === bKey) return compareNewest(a, b);
        return aKey > bKey ? -1 : 1;
      });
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
      if (supportsKind(item.category) && state.kind !== 'all' && itemKind(item) !== state.kind) return false;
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

  function formatRuntime(minutes) {
    const value = Number(minutes);
    if (!value) return '';
    const hours = Math.floor(value / 60);
    const rest = value % 60;
    if (hours && rest) return `${hours} ч ${rest} мин`;
    if (hours) return `${hours} ч`;
    return `${rest} мин`;
  }

  function formatSeasons(item) {
    if (itemKind(item) !== 'series') return '';
    const count = item.seasonsCount || (Array.isArray(item.seasons) ? item.seasons.length : 0);
    const parts = [];
    if (count) parts.push(`${count} ${plural(count, 'сезон', 'сезона', 'сезонов')}`);
    if (item.episodesCount) parts.push(`${item.episodesCount} ${plural(item.episodesCount, 'серия', 'серии', 'серий')}`);
    return parts.join(' · ');
  }

  function formatPages(pages) {
    return pages ? `${pages} стр.` : '';
  }

  function seasonRatingsHTML(item) {
    if (!Array.isArray(item.seasons) || !item.seasons.length) return '';
    return `
      <div class="season-view">
        <div class="fact-label">Оценки сезонов</div>
        <div class="season-pills">
          ${item.seasons.map((season) => `<span class="season-pill"><span>Сезон ${season.number}</span><b>${icon('star')}${season.rating}</b></span>`).join('')}
        </div>
      </div>`;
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
    const cover = coverMarkup(item, 'mini-cover', 'mini-initial');
    const withoutDate = options.planned || options.current;
    const metaParts = [itemNoun(item)];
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
        <p>Добавьте первый фильм, сериал, мультфильм, аниме или книгу. Отмечайте просмотренное, сохраняйте оценки и рецензии, а список желаемого пусть ждёт своего часа.</p>
        <div class="welcome-actions">${buttons}</div>
        <p class="welcome-hint">Всё хранится только в вашем браузере. Резервную копию можно сделать в настройках.</p>
      </div>`;
  }

  function overviewHTML() {
    const watched = items.filter((item) => item.status === 'watched');
    const planned = items.filter((item) => item.status === 'planned');
    const current = items.filter((item) => item.status === 'current');
    const favorites = items.filter((item) => item.favorite);
    const recent = watched.slice().sort((a, b) => {
      const aKey = watchedKey(a);
      const bKey = watchedKey(b);
      if (aKey === bKey) return compareNewest(a, b);
      return aKey > bKey ? -1 : 1;
    }).slice(0, 5);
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
      const watchedWord = key === 'books' ? 'прочитано' : 'посмотрено';
      const counts = [
        `${watchedList.length} ${watchedWord}`,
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

  function kindTabsHTML(categoryKey) {
    if (!supportsKind(categoryKey)) return '';
    const list = categoryItems(categoryKey, state.status);
    const counts = {
      all: list.length,
      movie: list.filter((item) => itemKind(item) === 'movie').length,
      series: list.filter((item) => itemKind(item) === 'series').length
    };
    const tabs = [
      ['all', 'Все'],
      ['movie', 'Фильмы'],
      ['series', 'Сериалы']
    ].map(([value, label]) => {
      const active = state.kind === value;
      return `<button type="button" role="tab" aria-selected="${active}" class="${active ? 'active' : ''}" data-action="set-kind" data-kind="${value}">${label} <span class="seg-count">${counts[value]}</span></button>`;
    }).join('');
    return `<div class="segmented kind-tabs" role="tablist" aria-label="Тип">${tabs}</div>`;
  }

  function categoryHTML(categoryKey) {
    const category = CATEGORIES[categoryKey];
    const watchedList = categoryItems(categoryKey, 'watched');
    const plannedList = categoryItems(categoryKey, 'planned');
    const currentList = categoryItems(categoryKey, 'current');
    if (!supportsKind(categoryKey)) state.kind = 'all';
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
          <button class="btn btn-primary" type="button" data-action="add" data-cat="${categoryKey}"${state.kind !== 'all' ? ` data-kind="${state.kind}"` : ''}>${icon('plus')}Добавить</button>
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

      ${kindTabsHTML(categoryKey)}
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
        <button class="btn btn-primary" type="button" data-action="add" data-cat="${categoryKey}" data-status="${state.status}"${state.kind !== 'all' ? ` data-kind="${state.kind}"` : ''}>${icon('plus')}${category.addLabel}</button>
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
    const base = categoryItems(categoryKey, state.status).filter((item) => (
      !supportsKind(categoryKey) || state.kind === 'all' || itemKind(item) === state.kind
    ));
    const list = sortItems(filterItems(base));
    const clearButton = $('.search-clear');
    if (clearButton) clearButton.hidden = !state.search;

    if (!list.length) {
      root.innerHTML = base.length ? emptySearchHTML() : emptyStatusHTML(categoryKey);
      return;
    }
    if (state.status === 'watched' && activeSort() === 'watched') {
      root.innerHTML = groupedByYearHTML(list);
      return;
    }
    root.innerHTML = prefs.view === 'list'
      ? `<div class="items-list">${list.map(listRow).join('')}</div>`
      : `<div class="items-grid">${list.map(itemCard).join('')}</div>`;
  }

  /* Группировка по годам: заголовок года, под ним записи за этот год.
     Список уже отсортирован «свежие сверху», поэтому годы идут по убыванию. */
  function groupedByYearHTML(list) {
    const groups = new Map();
    for (const item of list) {
      const key = item.year ? String(item.year) : 'none';
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(item);
    }
    return Array.from(groups.entries()).map(([year, items]) => {
      const title = year === 'none' ? 'Без даты' : year;
      const count = `${items.length} ${plural(items.length, 'запись', 'записи', 'записей')}`;
      const body = prefs.view === 'list'
        ? `<div class="items-list">${items.map(listRow).join('')}</div>`
        : `<div class="items-grid">${items.map(itemCard).join('')}</div>`;
      return `
        <section class="year-group" aria-label="${escapeAttr(title)}">
          <h2 class="year-group-title">${escapeHtml(title)}<span class="year-count">${count}</span></h2>
          ${body}
        </section>`;
    }).join('');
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
    state.kind = 'all';
    state.search = '';
    state.genre = 'all';
    state.favoriteOnly = false;
    renderApp();
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  function setKind(kind) {
    if (!['all', 'movie', 'series'].includes(kind) || kind === state.kind) return;
    state.kind = kind;
    state.genre = 'all';
    renderApp();
    requestAnimationFrame(() => {
      const button = $(`#page [data-action="set-kind"][data-kind="${kind}"]`);
      if (button) button.focus({ preventScroll: true });
    });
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
    state.kind = 'all';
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
        const kind = target.dataset.kind || (CATEGORIES[state.view] && state.kind !== 'all' ? state.kind : null);
        openFormModal({ category, status, kind });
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
      case 'set-kind':
        setKind(target.dataset.kind);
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
      case 'form-kind':
        setFormKind(target.dataset.kind);
        break;
      case 'add-season':
        addSeasonRow();
        break;
      case 'remove-season':
        removeSeasonRow(target);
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
      case 'sync-test':
        testGitHubConnection();
        break;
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
    if (event.target.name === 'seasonsCount') {
      syncSeasonRows(event.target.value);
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

  const ACCUSATIVE = { movies: 'фильм', series: 'сериал', cartoons: 'мультфильм', anime: 'аниме', books: 'книгу' };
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
    const isBooksCategory = item.category === 'books';
    const kind = itemKind(item);
    const rating = item.rating != null
      ? `<div class="fact"><div class="fact-label">Оценка</div><div class="fact-value">${icon('star')}${item.rating} / 10</div></div>`
      : `<div class="fact"><div class="fact-label">Оценка</div><div class="fact-value is-muted">Без оценки</div></div>`;
    const dateFact = watched
      ? `<div class="fact"><div class="fact-label">${isBooksCategory ? 'Прочитано' : 'Просмотрено'}</div><div class="fact-value${item.year ? '' : ' is-muted'}">${item.year ? escapeHtml(formatMonthYear(item.month, item.year)) : 'Дата не указана'}</div></div>`
      : '';
    const genres = item.genres.length
      ? `<div class="detail-chips">${item.genres.map((genre) => `<span class="detail-chip">${escapeHtml(genre)}</span>`).join('')}</div>`
      : '';
    const author = isBooksCategory && item.author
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
    const factList = [];
    if (watched) factList.push(rating, dateFact);
    if (item.releaseYear) {
      factList.push(`<div class="fact"><div class="fact-label">${isBooksCategory ? 'Год издания' : 'Год выхода'}</div><div class="fact-value">${item.releaseYear}</div></div>`);
    }
    if (item.runtime && kind !== 'series') {
      factList.push(`<div class="fact"><div class="fact-label">Длительность</div><div class="fact-value">${escapeHtml(formatRuntime(item.runtime))}</div></div>`);
    }
    if (formatSeasons(item)) {
      factList.push(`<div class="fact"><div class="fact-label">Сезоны</div><div class="fact-value">${escapeHtml(formatSeasons(item))}</div></div>`);
    }
    if (item.pages) {
      factList.push(`<div class="fact"><div class="fact-label">Страниц</div><div class="fact-value">${item.pages}</div></div>`);
    }
    if (progressFact) factList.push(progressFact);
    const facts = factList.length ? `<div class="detail-facts">${factList.join('')}</div>` : '';
    const seasonRatings = seasonRatingsHTML(item);
    const favLabel = item.favorite ? 'В избранном' : 'В избранное';
    const doneLabel = isBooksCategory ? 'Прочитал' : 'Посмотрел';
    const startLabel = statusLabel('current', item.category);
    const actions = watched
      ? `<button class="btn btn-primary" type="button" data-action="edit-item" data-id="${escapeAttr(item.id)}">${icon('pencil')}Изменить</button>`
      : `<button class="btn btn-secondary" type="button" data-action="edit-item" data-id="${escapeAttr(item.id)}">${icon('pencil')}Изменить</button>
         ${item.status === 'planned' ? `<button class="btn btn-secondary" type="button" data-action="mark-current" data-id="${escapeAttr(item.id)}">${icon('play')}${startLabel}</button>` : ''}
         <button class="btn btn-primary" type="button" data-action="mark-watched" data-id="${escapeAttr(item.id)}">${icon('check')}${doneLabel}</button>`;

    const html = `
      ${modalHead(itemNoun(item))}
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
        ${seasonRatings}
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

  function seasonSelectOptions(selected) {
    const options = ['<option value="">Без оценки</option>'];
    for (let value = 1; value <= 10; value += 1) {
      options.push(`<option value="${value}"${Number(selected) === value ? ' selected' : ''}>${value}</option>`);
    }
    return options.join('');
  }

  function seasonRowHTML(number, rating = null) {
    return `
      <div class="season-row" data-season-row data-season-number="${number}">
        <span class="season-row-label">Сезон ${number}</span>
        <div class="select-wrap form-select season-select">
          <select class="select" data-season-rating aria-label="Оценка сезона ${number}">${seasonSelectOptions(rating)}</select>
          ${icon('chevron-down')}
        </div>
        <button class="season-remove" type="button" data-action="remove-season" aria-label="Удалить сезон ${number}">${icon('x')}</button>
      </div>`;
  }

  function seasonRowsHTML(seasons) {
    if (!Array.isArray(seasons) || !seasons.length) return '';
    const seen = new Set();
    return seasons
      .slice()
      .sort((a, b) => a.number - b.number)
      .filter((season) => {
        if (!season || seen.has(season.number)) return false;
        seen.add(season.number);
        return true;
      })
      .map((season) => seasonRowHTML(season.number, season.rating))
      .join('');
  }

  function formHTML(options) {
    const { existing, category, status, month, year, kind } = options;
    const isEdit = Boolean(existing);
    const formKind = supportsKind(category)
      ? (kind || CATEGORIES[category].defaultKind)
      : (CATEGORIES[category].defaultKind || null);
    const isSeries = formKind === 'series' || category === 'series';
    const formTitle = formTitleFor(category, formKind, isEdit);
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
    const monthValue = existing ? (existing.month || '') : (month || (watched ? new Date().getMonth() + 1 : ''));
    const yearValue = year || '';
    const releaseYearValue = existing && existing.releaseYear ? existing.releaseYear : '';
    const runtimeValue = existing && existing.runtime ? existing.runtime : '';
    const seasonsCountValue = existing && existing.seasonsCount ? existing.seasonsCount : '';
    const episodesCountValue = existing && existing.episodesCount ? existing.episodesCount : '';
    const pagesValue = existing && existing.pages ? existing.pages : '';

    const categoryOptions = CATEGORY_ORDER.map((key) => `<option value="${key}"${key === category ? ' selected' : ''}>${CATEGORIES[key].label}</option>`).join('');
    const monthOptions = `<option value=""${monthValue ? '' : ' selected'}>Без даты</option>${MONTHS.map((name, index) => `<option value="${index + 1}"${Number(monthValue) === index + 1 ? ' selected' : ''}>${name}</option>`).join('')}`;
    const yearList = [];
    for (let value = CURRENT_YEAR; value >= 1900; value -= 1) yearList.push(value);
    if (yearValue && !yearList.includes(Number(yearValue))) yearList.unshift(Number(yearValue));
    const yearOptions = `<option value="">Год</option>${yearList.map((value) => `<option value="${value}"${Number(yearValue) === value ? ' selected' : ''}>${value}</option>`).join('')}`;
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
        : (category === 'books' ? 'Почему хочется прочитать? Можно оставить заметку…' : 'Почему хочется посмотреть? Можно оставить заметку…');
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

          <div class="field only-kind"${supportsKind(category) ? '' : ' hidden'}>
            <span class="field-label">Тип</span>
            <div class="segmented" role="group" aria-label="Тип">
              <button type="button" data-action="form-kind" data-kind="movie" class="${formKind === 'movie' ? 'active' : ''}" aria-pressed="${formKind === 'movie'}">Фильм</button>
              <button type="button" data-action="form-kind" data-kind="series" class="${formKind === 'series' ? 'active' : ''}" aria-pressed="${formKind === 'series'}">Сериал</button>
            </div>
            <input type="hidden" name="kind" value="${formKind || ''}">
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
              <label for="form-month" id="form-date-label">${category === 'books' ? 'Когда прочитал' : 'Когда посмотрел'}</label>
              <div class="date-row">
                <div class="select-wrap form-select">
                  <select class="select" id="form-month" name="month" aria-label="Месяц">${monthOptions}</select>
                  ${icon('chevron-down')}
                </div>
                <div class="select-wrap form-select">
                  <select class="select input-year" id="form-year" name="year" aria-label="Год">${yearOptions}</select>
                  ${icon('chevron-down')}
                </div>
              </div>
              <p class="field-hint">Необязательно. Месяц и год можно выбрать прокруткой; без года дата не сохраняется.</p>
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

          <div class="form-facts">
            <div class="field only-release">
              <label for="form-release-year">${category === 'books' ? 'Год издания' : 'Год выхода'}</label>
              <input class="input" id="form-release-year" name="releaseYear" type="number" min="1888" max="${CURRENT_YEAR + 3}" step="1" value="${releaseYearValue ? escapeAttr(releaseYearValue) : ''}" placeholder="Например, 2014" inputmode="numeric">
            </div>
            <div class="field only-runtime"${isSeries || category === 'books' ? ' hidden' : ''}>
              <label for="form-runtime">Длительность, мин</label>
              <input class="input" id="form-runtime" name="runtime" type="number" min="1" max="1200" step="1" value="${runtimeValue ? escapeAttr(runtimeValue) : ''}" placeholder="Например, 148" inputmode="numeric">
            </div>
            <div class="field only-seasons"${isSeries ? '' : ' hidden'}>
              <label for="form-seasons-count">Сезонов</label>
              <input class="input" id="form-seasons-count" name="seasonsCount" type="number" min="0" max="100" step="1" value="${seasonsCountValue ? escapeAttr(seasonsCountValue) : ''}" placeholder="Например, 4" inputmode="numeric">
            </div>
            <div class="field only-episodes"${isSeries ? '' : ' hidden'}>
              <label for="form-episodes-count">Серий всего</label>
              <input class="input" id="form-episodes-count" name="episodesCount" type="number" min="0" max="10000" step="1" value="${episodesCountValue ? escapeAttr(episodesCountValue) : ''}" placeholder="Например, 40" inputmode="numeric">
            </div>
            <div class="field only-pages"${category === 'books' ? '' : ' hidden'}>
              <label for="form-pages">Страниц</label>
              <input class="input" id="form-pages" name="pages" type="number" min="1" max="20000" step="1" value="${pagesValue ? escapeAttr(pagesValue) : ''}" placeholder="Например, 640" inputmode="numeric">
            </div>
          </div>

          <div class="field only-season-ratings"${isSeries ? '' : ' hidden'}>
            <div class="season-block-head">
              <span class="field-label">Оценки сезонов</span>
              <button class="btn btn-ghost btn-sm" type="button" data-action="add-season">${icon('plus')}Сезон</button>
            </div>
            <div class="season-rows" id="season-rows">${existing && existing.seasons ? seasonRowsHTML(existing.seasons) : ''}</div>
            <p class="field-hint">Необязательно. Можно поставить оценку каждому сезону отдельно — она появится в карточке сериала.</p>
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

  function openFormModal({ id = null, category = null, status = null, forceWatched = false, kind = null } = {}) {
    const existing = id ? items.find((item) => item.id === id) : null;
    if (id && !existing) return;
    const categoryKey = existing ? existing.category : (CATEGORIES[category] ? category : 'movies');
    let formKind = existing
      ? itemKind(existing)
      : (kind || CATEGORIES[categoryKey].defaultKind || null);
    if (!supportsKind(categoryKey) && categoryKey !== 'movies' && categoryKey !== 'series') formKind = null;
    let formStatus = existing ? existing.status : (STATUS_ORDER.includes(status) ? status : 'watched');
    if (forceWatched) formStatus = 'watched';

    let month = existing ? existing.month : (formStatus === 'watched' ? new Date().getMonth() + 1 : null);
    let year = existing ? existing.year : (formStatus === 'watched' ? CURRENT_YEAR : null);
    if (forceWatched && existing && !existing.year) {
      month = new Date().getMonth() + 1;
      year = CURRENT_YEAR;
    }

    const formTitle = formTitleFor(categoryKey, formKind, Boolean(existing));
    openModal(formHTML({
      existing,
      category: categoryKey,
      status: formStatus,
      month,
      year,
      kind: formKind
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
          : (category === 'books' ? 'Почему хочется прочитать? Можно оставить заметку…' : 'Почему хочется посмотреть? Можно оставить заметку…');
    }
    if (status === 'watched') {
      const month = form.querySelector('[name="month"]');
      const year = form.querySelector('[name="year"]');
      if (month && !month.value) month.value = String(new Date().getMonth() + 1);
      if (year && !year.value) year.value = String(CURRENT_YEAR);
    }
  }

  function formKindOf(form) {
    const category = form.querySelector('[name="category"]')?.value || 'movies';
    if (!supportsKind(category)) return CATEGORIES[category].defaultKind || null;
    const value = form.querySelector('[name="kind"]')?.value;
    return value === 'movie' || value === 'series' ? value : (CATEGORIES[category].defaultKind || null);
  }

  function applyFormKindUI(form, category, kind) {
    if (!form) return;
    const hiddenKind = form.querySelector('[name="kind"]');
    if (hiddenKind) hiddenKind.value = kind || '';
    $$('[data-action="form-kind"]', form).forEach((button) => {
      const active = button.dataset.kind === kind;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    const isBooks = category === 'books';
    const isSeries = kind === 'series';
    const kindField = form.querySelector('.only-kind');
    if (kindField) kindField.hidden = !supportsKind(category);
    const runtimeField = form.querySelector('.only-runtime');
    if (runtimeField) runtimeField.hidden = isBooks || isSeries;
    const seasonsField = form.querySelector('.only-seasons');
    if (seasonsField) seasonsField.hidden = !isSeries;
    const episodesField = form.querySelector('.only-episodes');
    if (episodesField) episodesField.hidden = !isSeries;
    const seasonRatings = form.querySelector('.only-season-ratings');
    if (seasonRatings) seasonRatings.hidden = !isSeries;
    const booksFields = $$('.only-books', form);
    booksFields.forEach((field) => { field.hidden = !isBooks; });
    const pagesField = form.querySelector('.only-pages');
    if (pagesField) pagesField.hidden = !isBooks;
    const releaseLabel = form.querySelector('label[for="form-release-year"]');
    if (releaseLabel) releaseLabel.textContent = isBooks ? 'Год издания' : 'Год выхода';
    const dateLabel = form.querySelector('#form-date-label');
    if (dateLabel) dateLabel.textContent = isBooks ? 'Когда прочитал' : 'Когда посмотрел';
    const isEdit = form.dataset.edit === 'true';
    const heading = $('#modal-title');
    const title = formTitleFor(category, kind, isEdit);
    if (heading) heading.textContent = title;
    const modal = $('#modal-root .modal');
    if (modal && heading) modal.setAttribute('aria-label', title);
  }

  function setFormKind(kind) {
    const form = $('#item-form');
    if (!form || (kind !== 'movie' && kind !== 'series')) return;
    const category = form.querySelector('[name="category"]')?.value || 'movies';
    if (!supportsKind(category)) return;
    applyFormKindUI(form, category, kind);
  }

  function seasonRowNumbers(form) {
    return $$('#season-rows [data-season-row]', form).map((row) => Number(row.dataset.seasonNumber) || 0);
  }

  function addSeasonRow(number = null) {
    const container = $('#season-rows');
    if (!container) return;
    const existingNumbers = seasonRowNumbers(document);
    const next = number || (existingNumbers.length ? Math.max(...existingNumbers) + 1 : 1);
    if (existingNumbers.includes(next)) return;
    container.insertAdjacentHTML('beforeend', seasonRowHTML(next));
  }

  function renumberSeasonRows() {
    const container = $('#season-rows');
    if (!container) return;
    $$('#season-rows [data-season-row]').forEach((row, index) => {
      const number = index + 1;
      row.dataset.seasonNumber = String(number);
      const label = row.querySelector('.season-row-label');
      if (label) label.textContent = `Сезон ${number}`;
      const select = row.querySelector('[data-season-rating]');
      if (select) select.setAttribute('aria-label', `Оценка сезона ${number}`);
      const remove = row.querySelector('[data-action="remove-season"]');
      if (remove) remove.setAttribute('aria-label', `Удалить сезон ${number}`);
    });
  }

  function removeSeasonRow(button) {
    const row = button?.closest('[data-season-row]');
    if (!row) return;
    row.remove();
    renumberSeasonRows();
  }

  function syncSeasonRows(count) {
    const value = Number(count);
    if (!Number.isInteger(value) || value < 1 || value > 100) return;
    const container = $('#season-rows');
    if (!container) return;
    const existing = seasonRowNumbers(document);
    for (let number = 1; number <= Math.min(value, 30); number += 1) {
      if (!existing.includes(number)) addSeasonRow(number);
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
    let kind = supportsKind(category)
      ? (form.querySelector('[name="kind"]')?.value || CATEGORIES[category].defaultKind || null)
      : (CATEGORIES[category].defaultKind || null);
    if (kind && kind !== 'movie' && kind !== 'series') kind = CATEGORIES[category].defaultKind || null;
    applyFormKindUI(form, category, kind);
    const datalist = $('#genre-suggestions');
    if (datalist) datalist.innerHTML = genreOptionsHTML(category);
    const genreInput = form.querySelector('[name="genres"]');
    if (genreInput) {
      const suggestions = CATEGORIES[category].genres;
      genreInput.placeholder = `Например, ${suggestions[0].toLowerCase()}, ${suggestions[1].toLowerCase()}`;
    }
    const progressInput = form.querySelector('[name="progress"]');
    if (progressInput) progressInput.placeholder = progressPlaceholderFor(category);
    const statusButtons = $$('.form-status button', form);
    statusButtons.forEach((button) => {
      const status = button.dataset.status;
      if (status === 'watched') button.textContent = statusShortLabel('watched', category);
      else if (status === 'current') button.textContent = statusShortLabel('current', category);
    });
    const reviewLabel = form.querySelector('#form-review-label');
    const statusValue = form.querySelector('[name="status"]')?.value;
    if (reviewLabel) reviewLabel.textContent = statusValue === 'watched' ? 'Рецензия' : 'Заметка';
    const review = form.querySelector('#form-review');
    if (review) {
      review.placeholder = statusValue === 'watched'
        ? 'Что запомнилось? Пара слов о впечатлениях…'
        : statusValue === 'current'
          ? (category === 'books' ? 'Как идёт чтение? Пара слов о впечатлениях…' : 'Как идёт просмотр? Пара слов о впечатлениях…')
          : (category === 'books' ? 'Почему хочется прочитать? Можно оставить заметку…' : 'Почему хочется посмотреть? Можно оставить заметку…');
    }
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
      const yearSelect = form.querySelector('[name="year"]');
      const monthRaw = String(monthSelect.value || '').trim();
      const yearRaw = String(yearSelect.value || '').trim();
      month = monthRaw ? (Number(monthRaw) || null) : null;
      const yearNumber = yearRaw ? Number(yearRaw) : null;
      const dateField = $('#field-date');
      if (yearRaw && (!Number.isInteger(yearNumber) || yearNumber < 1900 || yearNumber > CURRENT_YEAR)) {
        if (dateField) dateField.classList.add('has-error');
        yearSelect.focus();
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

    const intInRange = (value, min, max) => {
      const number = Number(value);
      return Number.isInteger(number) && number >= min && number <= max ? number : null;
    };

    const kind = supportsKind(category)
      ? (String(form.querySelector('[name="kind"]')?.value || '') === 'series' ? 'series' : 'movie')
      : (CATEGORIES[category].defaultKind || null);
    const isSeriesKind = kind === 'series';
    const isBooksCategory = category === 'books';

    let seasonsCount = null;
    let episodesCount = null;
    let seasons = [];
    if (isSeriesKind) {
      seasonsCount = intInRange(form.querySelector('[name="seasonsCount"]')?.value, 1, 100);
      episodesCount = intInRange(form.querySelector('[name="episodesCount"]')?.value, 1, 10000);
      const seenNumbers = new Set();
      for (const row of $$('#season-rows [data-season-row]', form)) {
        const number = intInRange(row.dataset.seasonNumber, 1, 100);
        const seasonRating = intInRange(row.querySelector('[data-season-rating]')?.value, 1, 10);
        if (!number || !seasonRating || seenNumbers.has(number)) continue;
        seenNumbers.add(number);
        seasons.push({ number, rating: seasonRating });
      }
      seasons.sort((a, b) => a.number - b.number);
      if (!seasonsCount && seasons.length) seasonsCount = Math.max(...seasons.map((entry) => entry.number));
    }

    const now = new Date().toISOString();
    const existing = form.dataset.id ? items.find((item) => item.id === form.dataset.id) : null;
    const values = {
      title,
      category,
      kind: isBooksCategory ? null : kind,
      status,
      genres: normalizeGenres(form.querySelector('[name="genres"]').value),
      rating,
      progress,
      month,
      year,
      releaseYear: intInRange(form.querySelector('[name="releaseYear"]')?.value, 1888, CURRENT_YEAR + 3),
      runtime: isSeriesKind || isBooksCategory ? null : intInRange(form.querySelector('[name="runtime"]')?.value, 1, 1200),
      seasonsCount,
      episodesCount,
      pages: isBooksCategory ? intInRange(form.querySelector('[name="pages"]')?.value, 1, 20000) : null,
      seasons: isSeriesKind ? seasons : [],
      author: isBooksCategory ? String(form.querySelector('[name="author"]').value || '').trim().slice(0, 120) : '',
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

  /* --- Русские названия: ivi + постеры Кинопоиска --- */

  const IVI_GENRE_FALLBACK = {
    105: 'Драма', 188: 'Драма', 95: 'Комедия', 94: 'Боевик', 127: 'Триллер',
    101: 'Приключения', 107: 'Мелодрама', 196: 'Мелодрама', 166: 'Фантастика',
    204: 'Фэнтези', 198: 'Семейный', 97: 'Детектив', 96: 'Детектив', 99: 'Ужасы',
    103: 'Военный', 192: 'Исторический', 218: 'Криминал', 228: 'Спорт',
    226: 'Биография', 225: 'Вестерн', 189: 'Музыкальный', 109: 'Документальный',
    284: 'Аниме', 418: 'Аниме', 160: 'Для детей', 251: 'Мультфильм', 219: 'Мультфильм', 123: 'Мультфильм'
  };
  const IVI_GENRE_SINGULAR = {
    'драмы': 'Драма', 'комедии': 'Комедия', 'боевики': 'Боевик', 'триллеры': 'Триллер',
    'мелодрамы': 'Мелодрама', 'детективы': 'Детектив', 'ужасы': 'Ужасы', 'приключения': 'Приключения',
    'фантастика': 'Фантастика', 'фэнтези': 'Фэнтези', 'семейные': 'Семейный', 'исторические': 'Исторический',
    'военные': 'Военный', 'документальные': 'Документальный', 'музыкальные': 'Музыкальный',
    'криминал': 'Криминал', 'биография': 'Биография', 'вестерн': 'Вестерн', 'мюзикл': 'Мюзикл',
    'аниме': 'Аниме', 'для детей': 'Для детей', 'детям': 'Для детей', 'детское': 'Для детей',
    'короткометражки': 'Короткометражка', 'мистические': 'Мистика', 'сказки': 'Сказка',
    'спорт': 'Спорт', 'артхаус': 'Артхаус'
  };
  const IVI_GENRE_SKIP = new Set(['российские', 'зарубежные', 'советские', 'турецкие', 'латино', 'экранизации', 'мировая классика', 'немое кино', 'фильмы-спектакли', 'по комиксам']);

  let iviGenrePromise = null;
  function loadIviGenres() {
    if (!iviGenrePromise) {
      const fallback = new Map(Object.entries(IVI_GENRE_FALLBACK).map(([id, name]) => [Number(id), name]));
      iviGenrePromise = fetchJson('https://api.ivi.ru/mobileapi/categories/v5/?app_version=870', 8000)
        .then((data) => {
          const map = new Map(fallback);
          for (const group of data.result || []) {
            for (const genre of group.genres || []) {
              if (genre && genre.id && genre.title) map.set(Number(genre.id), String(genre.title));
            }
          }
          return map;
        })
        .catch(() => fallback);
    }
    return iviGenrePromise;
  }

  function normalizeIviGenre(name) {
    const value = String(name || '').trim();
    if (!value) return '';
    const mapped = IVI_GENRE_SINGULAR[norm(value)];
    return mapped || value;
  }

  function iviTitle(row) {
    return String(row.title || '').replace(/\s+\d*\s*compilation$/i, '').trim();
  }

  function scoreTitleMatch(title, queryNorm) {
    const titleNorm = norm(title);
    if (!titleNorm || !queryNorm) return 0;
    if (titleNorm === queryNorm) return 10;
    if (titleNorm.startsWith(queryNorm) || queryNorm.startsWith(titleNorm)) return 7;
    if (titleNorm.includes(queryNorm) || queryNorm.includes(titleNorm)) return 5;
    const words = queryNorm.split(/\s+/).filter((word) => word.length > 2);
    if (words.length && words.every((word) => titleNorm.includes(word))) return 3;
    return 0;
  }

  const TRANSLIT_MAP = {
    'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'д': 'd', 'е': 'e', 'ж': 'zh', 'з': 'z',
    'и': 'i', 'й': 'y', 'к': 'k', 'л': 'l', 'м': 'm', 'н': 'n', 'о': 'o', 'п': 'p',
    'р': 'r', 'с': 's', 'т': 't', 'у': 'u', 'ф': 'f', 'х': 'h', 'ц': 'ts', 'ч': 'ch',
    'ш': 'sh', 'щ': 'sch', 'ъ': '', 'ы': 'y', 'ь': '', 'э': 'e', 'ю': 'yu', 'я': 'ya'
  };

  function translitRu(value) {
    return norm(value).split('').map((ch) => TRANSLIT_MAP[ch] ?? ch).join('').replace(/[^a-z0-9]+/g, ' ').trim();
  }

  function iviMatchesCategory(row, category, genreMap) {
    const genreNames = (Array.isArray(row.genres) ? row.genres : [])
      .map((id) => norm(genreMap.get(Number(id)) || ''));
    const cats = Array.isArray(row.categories) ? row.categories : [];
    /* Веб-видео, подкасты и спорт — не фильмы и не сериалы */
    if (cats.includes(123) || cats.includes(89) || cats.includes(23) || cats.includes(56)) return false;
    if (genreNames.includes('блогерское')) return false;
    if (category !== 'cartoons' && category !== 'anime') return true;
    if (category === 'cartoons') {
      return cats.includes(17) || cats.includes(20)
        || genreNames.some((name) => name.includes('мульт') || name === 'аниме' || name === 'для детей' || name.includes('сказк'));
    }
    return genreNames.some((name) => name === 'аниме');
  }

  function iviToResult(row, genreMap) {
    const title = iviTitle(row);
    const isSeries = Number(row.kind) === 2;
    const years = Array.isArray(row.years) ? row.years.filter(Number.isFinite) : [];
    const releaseYear = Number.isFinite(Number(row.year))
      ? Number(row.year)
      : (years.length ? Number(years[0]) : (row.release_date ? Number(String(row.release_date).slice(0, 4)) || null : null));
    const seasons = Array.isArray(row.seasons) ? row.seasons.filter((season) => season && !season.fake) : [];
    let seasonsCount = null;
    let episodesCount = null;
    if (isSeries) {
      seasonsCount = seasons.length || (Number(row.episode_count) > 0 ? 1 : null);
      const fromSeasons = seasons.reduce((sum, season) => sum + (Number(season.episode_count) || 0), 0);
      episodesCount = fromSeasons || (Number(row.episode_count) > 0 ? row.episode_count : null);
    }
    let runtime = null;
    if (isSeries) {
      if (row.duration && episodesCount) runtime = Math.round(row.duration / episodesCount / 60) || null;
    } else {
      const localized = (Array.isArray(row.localizations) ? row.localizations : []).find((entry) => Number(entry.duration) > 0);
      if (localized) runtime = Math.round(Number(localized.duration) / 60) || null;
    }
    const genreNames = (Array.isArray(row.genres) ? row.genres : [])
      .map((id) => normalizeIviGenre(genreMap.get(Number(id)) || ''))
      .filter((name) => name && !IVI_GENRE_SKIP.has(norm(name)))
      .slice(0, 3);
    const posters = Array.isArray(row.posters) ? row.posters : [];
    const vertical = posters.find((poster) => poster && poster.type === 'poster-vertical') || posters[0];
    const kpPoster = row.kp_id ? `https://st.kp.yandex.net/images/film_iphone/iphone360_${row.kp_id}.jpg` : '';
    return {
      title,
      year: releaseYear,
      releaseYear,
      orig: String(row.orig_title || row.international_title || ''),
      author: '',
      genres: genreNames,
      poster: kpPoster || (vertical && vertical.url) || '',
      kind: isSeries ? 'series' : 'movie',
      runtime,
      seasonsCount,
      episodesCount,
      source: kpPoster ? 'ivi · Кинопоиск' : 'ivi'
    };
  }

  async function searchIvi(query, category, kind, genreMap) {
    const url = 'https://api.ivi.ru/mobileapi/search/v7/?query=' + encodeURIComponent(query) + '&app_version=870';
    const json = await fetchJson(url, 9000);
    const rows = (json.result || []).filter((row) => iviMatchesCategory(row, category, genreMap));
    const matched = category === 'cartoons' || category === 'anime'
      ? (() => {
          const strict = rows.filter((row) => {
            const genreNames = (Array.isArray(row.genres) ? row.genres : [])
              .map((id) => norm(genreMap.get(Number(id)) || ''));
            const cats = Array.isArray(row.categories) ? row.categories : [];
            return category === 'cartoons'
              ? (cats.includes(17) || cats.includes(20) || genreNames.some((name) => name.includes('мульт') || name === 'аниме' || name === 'для детей' || name.includes('сказк')))
              : genreNames.some((name) => name === 'аниме');
          });
          return strict.length ? strict : rows;
        })()
      : rows;
    const queryNorm = norm(query);
    const queryTranslit = translitRu(query);
    return matched
      .map((row) => iviToResult(row, genreMap))
      .filter((result) => result.title && result.poster)
      .map((result) => ({
        ...result,
        score: Math.max(
          scoreTitleMatch(result.title, queryNorm),
          scoreTitleMatch(result.orig, queryTranslit)
        )
          + (kind && result.kind === kind ? 3 : 0)
          + (result.source.includes('Кинопоиск') ? 1 : 0)
      }));
  }

  /* --- Cinemeta: англоязычные названия и метаданные --- */

  const GENRE_RU = {
    'Action': 'Боевик', 'Adventure': 'Приключения', 'Animation': 'Анимация',
    'Biography': 'Биография', 'Comedy': 'Комедия', 'Crime': 'Криминал',
    'Documentary': 'Документальный', 'Drama': 'Драма', 'Family': 'Семейный',
    'Fantasy': 'Фэнтези', 'History': 'Исторический', 'Horror': 'Ужасы',
    'Music': 'Музыка', 'Musical': 'Мюзикл', 'Mystery': 'Детектив',
    'Romance': 'Мелодрама', 'Sci-Fi': 'Фантастика', 'Science Fiction': 'Фантастика',
    'Sport': 'Спорт', 'Thriller': 'Триллер', 'War': 'Военный', 'Western': 'Вестерн',
    'Short': 'Короткометражка', 'Reality': 'Реалити-шоу', 'Talk': 'Ток-шоу',
    'Film-Noir': 'Нуар', 'Superhero': 'Супергероика', 'Anime': 'Аниме',
    'Kids': 'Для детей', 'Children': 'Для детей', 'Adventure & Fantasy': 'Приключения'
  };

  function translateGenre(name) {
    const value = String(name || '').trim();
    return GENRE_RU[value] || value;
  }

  function seasonsFromVideos(videos) {
    if (!Array.isArray(videos)) return { seasonsCount: null, episodesCount: null };
    const map = new Map();
    for (const video of videos) {
      const season = Number(video && video.season);
      if (!Number.isInteger(season) || season < 1) continue;
      map.set(season, (map.get(season) || 0) + 1);
    }
    if (!map.size) return { seasonsCount: null, episodesCount: null };
    return {
      seasonsCount: map.size,
      episodesCount: Array.from(map.values()).reduce((sum, count) => sum + count, 0)
    };
  }

  function cinemetaToResult(meta, type) {
    const isSeries = type === 'series';
    const genres = (Array.isArray(meta.genre) ? meta.genre : []).slice(0, 3).map(translateGenre).filter(Boolean);
    const runtime = meta.runtime ? Number.parseInt(String(meta.runtime), 10) || null : null;
    const releaseYear = meta.year
      ? Number(String(meta.year).slice(0, 4)) || null
      : (meta.released ? Number(String(meta.released).slice(0, 4)) || null : null);
    const { seasonsCount, episodesCount } = isSeries ? seasonsFromVideos(meta.videos) : { seasonsCount: null, episodesCount: null };
    return {
      title: meta.name,
      year: releaseYear,
      releaseYear,
      author: '',
      genres,
      poster: String(meta.poster || '').replace('/small/', '/medium/'),
      kind: isSeries ? 'series' : 'movie',
      runtime: isSeries ? null : runtime,
      seasonsCount,
      episodesCount,
      source: 'Cinemeta'
    };
  }

  async function cinemetaCatalog(type, query) {
    const json = await fetchJson(`https://v3-cinemeta.strem.io/catalog/${type}/top/search=${encodeURIComponent(query)}.json`);
    return (json.metas || []).slice(0, 6);
  }

  async function searchCinemeta(query, category) {
    const types = category === 'movies' ? ['movie'] : category === 'series' ? ['series'] : ['movie', 'series'];
    const catalogs = await Promise.allSettled(types.map((type) => cinemetaCatalog(type, query)));
    const entries = [];
    catalogs.forEach((attempt, index) => {
      if (attempt.status !== 'fulfilled') return;
      const type = types[index];
      attempt.value.forEach((meta) => {
        if (meta && meta.name && meta.imdb_id) entries.push({ meta, type });
      });
    });
    if (!entries.length) return [];
    const enriched = await Promise.allSettled(entries.slice(0, 6).map(async (entry) => {
      const json = await fetchJson(`https://v3-cinemeta.strem.io/meta/${entry.type}/${entry.meta.imdb_id}.json`);
      return cinemetaToResult(json.meta || entry.meta, entry.type);
    }));
    return enriched
      .filter((attempt) => attempt.status === 'fulfilled')
      .map((attempt) => attempt.value)
      .filter((result) => result.title && result.poster)
      .map((result) => ({
        ...result,
        score: Math.max(
          scoreTitleMatch(result.title, norm(query)),
          scoreTitleMatch(result.title, translitRu(query))
        ) + (result.poster ? 1 : 0)
      }));
  }

  /* --- Книги: Литрес, Google Books, Open Library, Wikipedia --- */

  async function fetchLitresViaProxies(target) {
    const attempts = [
      { url: 'https://proxy.corsfix.com/?' + target, unwrap: false },
      { url: 'https://api.allorigins.win/get?url=' + encodeURIComponent(target), unwrap: true }
    ];
    let lastError = null;
    for (const attempt of attempts) {
      try {
        const json = await fetchJson(attempt.url, 11000);
        const payload = attempt.unwrap ? JSON.parse(String(json.contents || '{}')) : json;
        if (payload && payload.payload) return payload;
        throw new Error('litres-empty');
      } catch (e) {
        lastError = e;
      }
    }
    throw lastError || new Error('litres-failed');
  }

  async function searchLitres(title) {
    const target = 'https://api.litres.ru/foundation/api/search?q=' + encodeURIComponent(title.trim().slice(0, 120)) + '&types=text_book&limit=8';
    const data = await fetchLitresViaProxies(target);
    const rows = (data && data.payload && data.payload.data) || [];
    const queryNorm = norm(title);
    return rows
      .map((row) => {
        const inst = (row && row.instance) || {};
        const coverUrl = String(inst.cover_url || '');
        const symbols = Number(inst.symbols_count) || 0;
        const pages = symbols > 1000 ? Math.max(1, Math.round(symbols / 1800)) : null;
        const writtenYear = inst.date_written_at ? Number(String(inst.date_written_at).slice(0, 4)) || null : null;
        return {
          title: String(inst.title || ''),
          year: writtenYear,
          releaseYear: writtenYear,
          author: (Array.isArray(inst.persons) ? inst.persons : [])
            .filter((person) => person && person.role === 'author')
            .map((person) => person.full_name)[0] || '',
          genres: [],
          poster: coverUrl ? `https://static.litres.ru${coverUrl}` : '',
          pages,
          kind: null,
          source: 'Литрес',
          score: scoreTitleMatch(String(inst.title || ''), queryNorm) + 3
        };
      })
      .filter((result) => result.title && validCover(result.poster));
  }

  async function searchGoogleBooks(title) {
    const query = encodeURIComponent(title.trim().slice(0, 120));
    const json = await fetchJson(`https://www.googleapis.com/books/v1/volumes?q=${query}&maxResults=10&printType=books`);
    const queryNorm = norm(title);
    return (json.items || [])
      .filter((entry) => entry.volumeInfo && entry.volumeInfo.imageLinks && entry.volumeInfo.imageLinks.thumbnail)
      .map((entry) => {
        const links = entry.volumeInfo.imageLinks;
        const poster = String(links.medium || links.large || links.thumbnail || links.smallThumbnail || '')
          .replace(/^http:\/\//i, 'https://')
          .replace('zoom=1', 'zoom=2')
          .replace('&edge=curl', '');
        return {
          title: entry.volumeInfo.title,
          year: entry.volumeInfo.publishedDate ? Number(String(entry.volumeInfo.publishedDate).slice(0, 4)) || null : null,
          releaseYear: entry.volumeInfo.publishedDate ? Number(String(entry.volumeInfo.publishedDate).slice(0, 4)) || null : null,
          author: (entry.volumeInfo.authors && entry.volumeInfo.authors[0]) || '',
          genres: [],
          poster,
          pages: entry.volumeInfo.pageCount || null,
          kind: null,
          source: 'Google Books',
          score: scoreTitleMatch(entry.volumeInfo.title, queryNorm) + 2 + (entry.volumeInfo.language === 'ru' ? 2 : 0)
        };
      })
      .filter((result) => result.title && validCover(result.poster));
  }

  async function searchOpenLibrary(title) {
    const fields = 'title,author_name,first_publish_year,cover_i,number_of_pages_median';
    const query = encodeURIComponent(title.trim().slice(0, 120));
    const settled = await Promise.allSettled([
      fetchJson(`https://openlibrary.org/search.json?q=${query}&limit=10&fields=${fields}`),
      fetchJson(`https://openlibrary.org/search.json?title=${query}&limit=10&fields=${fields}`)
    ]);
    const docs = [];
    const seenDocs = new Set();
    for (const attempt of settled) {
      if (attempt.status !== 'fulfilled' || !attempt.value.docs) continue;
      for (const doc of attempt.value.docs) {
        if (doc.cover_i && !seenDocs.has(doc.cover_i)) {
          seenDocs.add(doc.cover_i);
          docs.push(doc);
        }
      }
    }
    const queryNorm = norm(title);
    return docs
      .map((doc) => ({
        title: doc.title || '',
        year: doc.first_publish_year || null,
        releaseYear: doc.first_publish_year || null,
        author: (doc.author_name && doc.author_name[0]) || '',
        genres: [],
        poster: `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg`,
        pages: doc.number_of_pages_median ? Number(doc.number_of_pages_median) || null : null,
        kind: null,
        source: 'Open Library',
        score: scoreTitleMatch(doc.title || '', queryNorm) + 1
      }))
      .filter((result) => result.title && validCover(result.poster));
  }

  async function searchWikipediaBooks(title) {
    const query = title.trim().slice(0, 120);
    const url = 'https://ru.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=' + encodeURIComponent(query)
      + '&gsrlimit=8&prop=pageimages&piprop=thumbnail&pithumbsize=400&format=json&origin=*';
    const data = await fetchJson(url, 9000);
    const pages = Object.values((data && data.query && data.query.pages) || {});
    const queryNorm = norm(query);
    return pages
      .filter((page) => page && page.thumbnail && page.thumbnail.source)
      .map((page) => ({
        title: page.title,
        year: null,
        releaseYear: null,
        author: '',
        genres: [],
        poster: page.thumbnail.source,
        pages: null,
        kind: null,
        source: 'Wikipedia',
        score: scoreTitleMatch(page.title, queryNorm)
      }))
      .filter((result) => result.score > 0 && validCover(result.poster));
  }

  function mergeResults(lists) {
    const seen = new Map();
    for (const list of lists) {
      for (const result of list) {
        const key = `${norm(result.title)}|${result.kind || ''}`;
        const previous = seen.get(key);
        if (!previous || (result.score || 0) > (previous.score || 0)) seen.set(key, result);
      }
    }
    return Array.from(seen.values()).sort((a, b) => (b.score || 0) - (a.score || 0));
  }

  function uniqueSources(results) {
    const sources = [];
    for (const result of results) {
      String(result.source || '').split('·').forEach((part) => {
        const value = part.trim();
        if (value && !sources.includes(value)) sources.push(value);
      });
    }
    return sources.slice(0, 3).join(' · ');
  }

  async function searchBooks(title) {
    const attempts = await Promise.allSettled([
      searchLitres(title),
      searchGoogleBooks(title),
      searchOpenLibrary(title),
      searchWikipediaBooks(title)
    ]);
    return mergeResults(attempts
      .filter((attempt) => attempt.status === 'fulfilled' && Array.isArray(attempt.value))
      .map((attempt) => attempt.value));
  }

  async function searchVideoPosters(title, category, kind) {
    const query = title.trim().slice(0, 120);
    const attempts = await Promise.allSettled([
      loadIviGenres().then((genreMap) => searchIvi(query, category, kind, genreMap)),
      searchCinemeta(query, category)
    ]);
    const lists = [];
    for (const attempt of attempts) {
      if (attempt.status === 'fulfilled' && Array.isArray(attempt.value)) lists.push(attempt.value);
    }
    return mergeResults(lists);
  }

  async function searchPosters(title, category, kind) {
    if (category === 'books') {
      const results = await searchBooks(title);
      if (!results.length) throw new Error('no-book-results');
      return { results: results.slice(0, 8), source: uniqueSources(results) };
    }
    const results = await searchVideoPosters(title, category, kind);
    if (!results.length) throw new Error('no-results');
    return { results: results.slice(0, 10), source: uniqueSources(results) };
  }

  function resultMetaLine(result) {
    const parts = [];
    if (result.year) parts.push(result.year);
    if (result.kind && KIND_LABELS[result.kind]) parts.push(KIND_LABELS[result.kind]);
    if (result.runtime && result.kind !== 'series') parts.push(formatRuntime(result.runtime));
    if (result.kind === 'series' && result.seasonsCount) {
      parts.push(`${result.seasonsCount} ${plural(result.seasonsCount, 'сезон', 'сезона', 'сезонов')}`);
    }
    if (result.episodesCount) {
      parts.push(`${result.episodesCount} ${plural(result.episodesCount, 'серия', 'серии', 'серий')}`);
    }
    if (result.pages) parts.push(`${result.pages} стр.`);
    if (Array.isArray(result.genres) && result.genres[0]) parts.push(result.genres[0]);
    return parts.filter(Boolean).join(' · ');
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
    const kind = formKindOf(form);
    const elements = posterBoxElements();
    if (!elements) return;

    elements.box.hidden = false;
    elements.title.textContent = 'Подбор по названию';
    elements.results.innerHTML = '<div class="poster-state">Ищу обложки…</div>';
    titleInput.blur();

    let search;
    try {
      search = await searchPosters(title, category, kind);
    } catch (e) {
      if (!document.contains(elements.box)) return;
      elements.results.innerHTML = /no-book-results/.test(String(e))
        ? '<div class="poster-state">Ничего не нашлось. Попробуйте уточнить название, проверить раскладку или добавьте фото вручную.</div>'
        : '<div class="poster-state">Не удалось получить результаты. Проверьте соединение или добавьте фото вручную.</div>';
      return;
    }
    if (!document.contains(elements.box)) return;

    const results = search.results || [];
    const sourceNote = search.source || '';

    if (!results.length) {
      elements.results.innerHTML = '<div class="poster-state">Ничего не нашлось. Попробуйте уточнить название или добавьте фото вручную.</div>';
      return;
    }

    elements.title.textContent = sourceNote ? `Подбор по названию · ${sourceNote}` : 'Подбор по названию';
    elements.results.innerHTML = results.map((result) => `
      <button type="button" class="poster-result" data-action="pick-poster" data-result="${escapeAttr(JSON.stringify(result))}">
        <span class="poster-thumb"><img src="${escapeAttr(result.poster)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer"></span>
        <span class="poster-main">
          <span class="poster-name">${escapeHtml(truncate(result.title, 60))}</span>
          <span class="poster-meta">${escapeHtml(resultMetaLine(result) || sourceNote)}</span>
        </span>
      </button>`).join('');
  }

  function fillFormFromResult(form, result, category) {
    const setIfEmpty = (name, value) => {
      if (value === null || value === undefined || value === '') return;
      const input = form.querySelector(`[name="${name}"]`);
      if (!input || String(input.value).trim()) return;
      input.value = String(value);
      input.dispatchEvent(new Event('input', { bubbles: true }));
    };
    if (result.author) setIfEmpty('author', result.author);
    if (Array.isArray(result.genres) && result.genres.length) {
      setIfEmpty('genres', result.genres.filter(Boolean).join(', '));
    }
    if (result.releaseYear) setIfEmpty('releaseYear', result.releaseYear);
    const kind = formKindOf(form);
    const isBooks = category === 'books';
    const isSeries = kind === 'series';
    if (!isSeries && !isBooks && result.runtime) setIfEmpty('runtime', result.runtime);
    if (isSeries) {
      if (result.seasonsCount) setIfEmpty('seasonsCount', result.seasonsCount);
      if (result.episodesCount) setIfEmpty('episodesCount', result.episodesCount);
    }
    if (isBooks && result.pages) setIfEmpty('pages', result.pages);
  }

  function pickPoster(button) {
    const form = $('#item-form');
    if (!form) return;
    let result = {};
    try {
      result = JSON.parse(button.dataset.result || '{}');
    } catch (e) {
      result = {};
    }
    const poster = String(result.poster || button.dataset.poster || '');
    if (!poster || !validCover(poster)) {
      showToast('Не удалось получить обложку');
      return;
    }
    const category = form.querySelector('[name="category"]')?.value || 'movies';
    if (result.kind && supportsKind(category)) setFormKind(result.kind);
    const coverInput = $('#form-cover');
    if (coverInput) {
      coverInput.value = poster;
      coverInput.dispatchEvent(new Event('input', { bubbles: true }));
      syncCoverPreview();
    }
    fillFormFromResult(form, result, category);
    closePosterResults();
    showToast('Обложка и данные заполнены');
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
    if (!sync || !sync.gistId) {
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
          <button class="btn btn-ghost btn-sm" type="button" data-action="sync-test">Проверить связь с GitHub</button>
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
          ${(loadSync()?.gistId) ? 'Синхронизация с GitHub включена.' : 'Данные хранятся только в этом браузере.'}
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
      if (!raw || typeof raw !== 'object' || !raw.token) return null;
      return {
        token: String(raw.token),
        gistId: raw.gistId ? String(raw.gistId) : '',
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
    if (!sync || !sync.token) {
      const error = new Error('not-connected');
      throw error;
    }
    const headers = {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${sync.token}`
    };
    if (options.body) headers['Content-Type'] = 'application/json';
    const response = await fetch(`https://api.github.com${path}`, {
      method: options.method || 'GET',
      headers,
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
    /* Токены GitHub состоят только из латиницы, цифр и «_».
       Всё остальное — невидимые символы или мусор от копирования. */
    const cleaned = String(tokenRaw || '').replace(/[^A-Za-z0-9_]/g, '');
    const hadJunk = cleaned !== String(tokenRaw || '').trim();
    /* Классические токены: ghp_/gho_/ghu_/ghs_ + 36 символов (всего 40),
       старые токены — 40 латинских символов без префикса. */
    const token = cleaned.replace(/^(bearer|token)/i, '');
    if (token.length < 20) {
      showToast('Вставьте токен GitHub с доступом к gist (начинается с ghp_)');
      return;
    }
    if (/^github_pat_/i.test(token)) {
      showToast('Это fine-grained токен (github_pat_…). Нужен классический: GitHub → Settings → Developer settings → Tokens (classic) → Generate new token (classic), галочка «gist».', '', null, 10000);
      return;
    }
    const formatOk = /^gh[pousr]_[A-Za-z0-9]{36}$/.test(token) || /^[A-Za-z0-9]{40}$/.test(token);
    if (!formatOk) {
      showToast('Токен выглядит неполным: у классического токена 40 символов (ghp_ + 36). Откройте страницу токена на GitHub, нажмите значок копирования рядом с ключом и вставьте сюда целиком.', '', null, 12000);
      return;
    }
    saveSync({ token, gistId: '', auto: true, lastSyncAt: null, lastLocalChangeAt: null });
    if (hadJunk) showToast('Из токена убраны посторонние символы — пробую подключиться…');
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
      const status = e && e.status;
      const errorText = String(e || '');
      let message;
      if (/invalid|header|failed to construct/i.test(errorText) && !status) {
        message = 'Токен скопировался с посторонними символами, и браузер не смог отправить запрос. Вставьте только сам ключ ghp_… (лучше набрать заново или скопировать с сайта GitHub).';
      } else if (status === 401) {
        message = 'GitHub отклонил токен. Причины: токен пересоздан (кнопка Regenerate отзывает старый), скопирован не полностью или отозван. Создайте новый классический токен с галочкой «gist» и вставьте его заново.';
      } else if (status === 403) {
        message = 'У токена нет права «gist». Создайте классический токен и отметьте галочку gist.';
      } else if (status) {
        message = `GitHub ответил ошибкой ${status}. Попробуйте ещё раз или создайте новый токен.`;
      } else if (navigator.onLine === false) {
        message = 'Нет подключения к интернету. Включите сеть и попробуйте снова.';
      } else {
        const stage = await diagnoseGitHubAuth();
        if (stage === 'network') {
          message = 'api.github.com недоступен из вашей сети. Попробуйте другой Wi-Fi, мобильный интернет или другой VPN.';
        } else if (stage === 'auth') {
          message = 'Связь с GitHub есть, но сеть пропускает только простые запросы — запросы с токеном блокируются (такое бывает с фильтрами провайдера). Помогает другой VPN-сервер или мобильный интернет.';
        } else {
          message = 'Связь с GitHub есть, но запрос с вашим токеном не проходит. Обычно это лишние символы в токене — вставьте его заново. Если повторится, попробуйте ещё раз через минуту.';
        }
      }
      showToast(message, '', null, 10000);
    }
    if (document.querySelector('.modal')) openSettingsModal();
  }

  /* Диагностика: 1) простой запрос без токена; 2) запрос с заголовком
     Authorization (вызывает CORS-preflight) — так видно, что именно блокируется. */
  async function diagnoseGitHubAuth() {
    const timeoutOption = typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function'
      ? { signal: AbortSignal.timeout(7000) }
      : {};
    try {
      const simple = await fetch('https://api.github.com/zen', { cache: 'no-store', ...timeoutOption });
      if (!simple.ok) return 'network';
    } catch (e) {
      return 'network';
    }
    try {
      await fetch('https://api.github.com/user', {
        cache: 'no-store',
        headers: { Authorization: 'Bearer ghp_diagcheck0123456789' },
        ...timeoutOption
      });
      return 'ok';
    } catch (e) {
      return 'auth';
    }
  }

  function disconnectSync() {
    saveSync(null);
    showToast('Синхронизация отключена. Данные остались на устройстве.');
    if (document.querySelector('.modal')) openSettingsModal();
  }

  async function testGitHubConnection() {
    showToast('Проверяю связь с GitHub…');
    try {
      const options = typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function'
        ? { signal: AbortSignal.timeout(8000), cache: 'no-store' }
        : { cache: 'no-store' };
      const response = await fetch('https://api.github.com/zen', options);
      if (response.ok) {
        showToast('Связь с GitHub есть ✓ Значит, проблема в токене: он должен быть классическим (ghp_…) с галочкой «gist».', '', null, 9000);
      } else {
        showToast(`GitHub отвечает ошибкой ${response.status}. Попробуйте позже или через другой VPN-сервер.`, 9000);
      }
    } catch (e) {
      showToast('api.github.com недоступен из вашей сети. Попробуйте другой Wi-Fi, мобильный интернет или другой VPN.', '', null, 10000);
    }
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

    /* Обновление PWA: когда новый service worker перехватывает управление,
       страница автоматически перезагружается на свежую версию. */
    if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
      let refreshing = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (refreshing) return;
        refreshing = true;
        try { sessionStorage.setItem('polka.updated', '1'); } catch (e) { /* noop */ }
        window.location.reload();
      });
    }
    try {
      if (sessionStorage.getItem('polka.updated') === '1') {
        sessionStorage.removeItem('polka.updated');
        showToast('Приложение обновлено');
      }
    } catch (e) { /* noop */ }
  }

  init();

})();
