(() => {
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }

  const header = document.querySelector('.site-header');
  const heroStage = document.querySelector('.hero-stage');
  const scrollCue = document.querySelector('.scroll-cue');
  const menuButton = document.querySelector('.menu-button');
  const nav = document.querySelector('.primary-nav');
  const isHomePage = Boolean(heroStage);
  const homeUrl = `${window.location.pathname}${window.location.search}`;
  const newsItems = Array.isArray(window.NEWS_ITEMS)
    ? window.NEWS_ITEMS.slice().sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')))
    : [];

  const normalizeHomeScroll = () => {
    if (!isHomePage || (window.location.hash && window.location.hash !== '#about')) return;
    if (window.location.hash === '#about') {
      history.replaceState(null, '', homeUrl);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  };

  const updateScrollState = () => {
    const hasScrolled = window.scrollY > 64;
    const headerHeight = header ? header.offsetHeight : 0;
    const inWhiteContent = heroStage ? window.scrollY >= heroStage.offsetHeight - headerHeight : hasScrolled;

    if (header && !header.classList.contains('always-solid')) {
      header.classList.toggle('over-intro', isHomePage && window.scrollY > 16 && !inWhiteContent);
      header.classList.toggle('is-scrolled', inWhiteContent);
    }

    if (scrollCue) {
      scrollCue.classList.toggle('is-hidden', hasScrolled);
    }
  };

  const closeMenu = () => {
    if (!menuButton || !nav) return;
    menuButton.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
    document.body.classList.remove('menu-open');
  };

  const parseNewsDate = (date) => {
    const parts = String(date || '').split('-').map((part) => Number(part));
    if (parts.length !== 3 || parts.some((part) => Number.isNaN(part))) return null;
    return new Date(parts[0], parts[1] - 1, parts[2]);
  };

  const formatNewsDate = (date, options) => {
    const parsed = parseNewsDate(date);
    if (!parsed) return '';
    return new Intl.DateTimeFormat('en-US', options).format(parsed);
  };

  const appendNewsTitle = (heading, item, showLabel = false) => {
    if (item.link) {
      const link = document.createElement('a');
      link.href = item.link;
      link.textContent = item.title;
      if (showLabel) {
        const label = document.createElement('span');
        label.className = 'home-news-link';
        label.textContent = 'Link';
        link.append(label);
      }
      heading.append(link);
      return;
    }
    heading.textContent = item.title;
  };

  const renderHomeNews = () => {
    const list = document.querySelector('[data-home-news-list]');
    if (!list || !newsItems.length) return;
    list.textContent = '';

    newsItems.slice(0, 5).forEach((item) => {
      const row = document.createElement('article');
      row.className = 'home-news-row';

      const time = document.createElement('time');
      time.className = 'home-news-date';
      time.dateTime = item.date;
      time.textContent = formatNewsDate(item.date, { month: '2-digit', year: '2-digit' });

      const copy = document.createElement('div');
      copy.className = 'home-news-copy';

      const title = document.createElement('h3');
      appendNewsTitle(title, item, true);

      const summary = document.createElement('p');
      summary.textContent = item.summary || item.description || '';

      copy.append(title, summary);
      row.append(time, copy);
      list.append(row);
    });
  };

  const renderNewsFeed = () => {
    const feed = document.querySelector('[data-news-feed]');
    if (!feed || !newsItems.length) return;
    feed.textContent = '';

    newsItems.forEach((item) => {
      const entry = document.createElement('article');
      entry.className = 'news-feed-item';

      const time = document.createElement('time');
      time.className = 'news-feed-date';
      time.dateTime = item.date;
      time.textContent = formatNewsDate(item.date, { month: 'long', day: 'numeric', year: 'numeric' });

      const title = document.createElement('h2');
      title.className = 'news-feed-title';
      appendNewsTitle(title, item);

      const description = document.createElement('p');
      description.className = 'news-feed-description';
      description.textContent = item.description || item.summary || '';

      entry.append(time, title, description);

      if (item.link) {
        const links = document.createElement('div');
        links.className = 'news-links';
        const sources = [{ href: item.link, label: item.linkLabel }, ...(item.extraLinks || [])];
        links.textContent = sources.length > 1 ? 'Links:' : 'Link:';
        sources.forEach(({ href, label }) => {
          const source = document.createElement('a');
          source.href = href;
          source.textContent = label || 'Read more';
          links.append(source);
        });
        entry.append(links);
      }

      const photos = item.photos || (item.image ? [item] : []);
      const gallery = document.createElement('div');
      gallery.className = 'news-photos';
      photos.forEach((photo) => {
        const figure = document.createElement('figure');
        figure.className = 'news-feed-figure';

        const image = document.createElement('img');
        image.loading = 'lazy';
        image.src = photo.image;
        image.alt = photo.imageAlt || '';
        figure.append(image);

        if (photo.caption) {
          const caption = document.createElement('figcaption');
          caption.textContent = photo.caption;
          figure.append(caption);
        }

        gallery.append(figure);
      });
      if (photos.length) entry.append(gallery);

      feed.append(entry);
    });
  };

  const navElements = {
    About: ['O', 8],
    Research: ['Ar', 18],
    Presentations: ['Ta', 73],
    News: ['Ne', 10],
    Glass: ['La', 57],
    Contact: ['N', 7]
  };

  nav?.querySelectorAll('a').forEach((link) => {
    const label = link.textContent.trim();
    const element = navElements[label];
    if (!element) return;

    const [symbol, number] = element;
    const start = label.toLowerCase().indexOf(symbol.toLowerCase());
    if (start < 0) return;
    const end = start + symbol.length;

    // Keep the original word in flow so the other links never move.
    const before = document.createElement('span');
    const letters = document.createElement('span');
    const original = document.createElement('span');
    const after = document.createElement('span');
    const tile = document.createElement('span');
    before.className = 'nav-before';
    before.textContent = label.slice(0, start);
    letters.className = 'nav-letters';
    original.className = 'nav-original';
    original.textContent = label.slice(start, end);
    after.className = 'nav-after';
    after.textContent = label.slice(end);
    tile.className = 'nav-tile';
    tile.dataset.number = number;
    tile.dataset.symbol = symbol;
    tile.setAttribute('aria-hidden', 'true');
    letters.append(original, tile);
    link.setAttribute('aria-label', label);
    link.style.setProperty('--nav-shift', symbol.length === 1 ? '14px' : '11px');
    link.replaceChildren(before, letters, after);
  });

  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const opening = menuButton.getAttribute('aria-expanded') !== 'true';
      menuButton.setAttribute('aria-expanded', String(opening));
      nav.classList.toggle('is-open', opening);
      document.body.classList.toggle('menu-open', opening);
    });

    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
  }

  document.querySelectorAll('a[href="#about"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (!isHomePage) return;
      event.preventDefault();
      closeMenu();
      history.replaceState(null, '', homeUrl);
      window.scrollTo({ top: 0, left: 0 });
      updateScrollState();
    });
  });

  document.querySelectorAll('[data-current-year]').forEach((node) => {
    node.textContent = new Date().getFullYear();
  });

  renderHomeNews();
  renderNewsFeed();

  window.addEventListener('scroll', updateScrollState, { passive: true });
  window.addEventListener('resize', updateScrollState);
  window.addEventListener('pageshow', () => {
    normalizeHomeScroll();
    updateScrollState();
  });
  normalizeHomeScroll();
  updateScrollState();
})();
