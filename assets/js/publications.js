(() => {
  const venues = {
    Padova: { point: [45.407, 11.876], logo: 'shaping10', host: 'Shaping10' },
    'San Diego': { point: [32.716, -117.161], logo: 'tms', host: 'TMS' },
    'Jefferson City': { point: [38.579, -92.173], logo: 'um', host: 'University of Missouri System', spread: [0, -1] },
    Houston: { point: [29.717, -95.402], logo: 'rice', host: 'Rice University' },
    Columbus: { point: [39.969, -83.001], logo: 'ms25', host: 'MS&T25', spread: [0.5, -0.8] },
    Rolla: { point: [37.955, -91.773], logo: 'mst', host: 'Missouri S&T', spread: [0.5, 0.6] },
    'Kansas City': { point: [39.034, -94.577], logo: 'umkc', host: 'University of Missouri–Kansas City', spread: [-0.6, -0.5] },
    Pittsburgh: { point: [40.446, -79.996], logo: 'ms24', host: 'MS&T24', spread: [1, 0] }
  };
  const section = document.querySelector('.presentation-explorer');
  const overview = section.querySelector('.map-overview');
  const detail = section.querySelector('.map-detail');
  const [prev, next, close] = detail.querySelectorAll('button');
  const content = detail.querySelector('.detail-content');
  const filters = section.querySelectorAll('.map-filters button');
  const browse = section.querySelector('.browse-talks');
  const legend = section.querySelector('.legend-toggle');
  const key = section.querySelector('.map-key');
  const preview = section.querySelector('.pin-preview');
  const entries = Array.from(document.querySelector('#presentations').content.children, node => ({
    node,
    year: node.querySelector('time').dateTime.slice(0, 4),
    title: node.querySelector('h3').textContent,
    city: node.querySelector('.venue').textContent,
    type: node.querySelector('.presentation-meta span').textContent,
    invited: node.querySelector('.presentation-meta').textContent.includes('Invited')
  }));

  const map = L.map('talk-map', {
    preferCanvas: true,
    zoomControl: false,
    zoomSnap: 0.1,
    maxZoom: 8,
    maxBounds: [[-85, -180], [85, 180]],
    maxBoundsViscosity: 1,
    attributionControl: false
  });
  L.control.zoom({ position: 'topright' }).addTo(map);
  L.control.attribution({ prefix: '<a href="https://leafletjs.com">Leaflet</a>' })
    .addAttribution('<a href="https://www.naturalearthdata.com/">Natural Earth</a>').addTo(map);

  function resetView() {
    const { x: width, y: height } = map.getSize();
    const zoom = Math.log2(Math.min(width, height * 2) / 256);
    map.setMinZoom(Math.floor(zoom * 10) / 10);
    map.fitBounds([[24, -127], [59, 32]], { padding: [22, 12], animate: false });
  }
  resetView();
  const border = { interactive: false, color: '#d4d5d6', weight: 0.8 };
  L.geoJSON(window.MAP_BOUNDARIES.land, {
    ...border, fill: true, fillColor: '#f3f3f2', fillOpacity: 1
  }).addTo(map);
  const states = L.geoJSON(window.MAP_BOUNDARIES.states, border);
  const pins = new Map();
  let filter = 'All';
  let matches = [];
  let sequence = [];
  let index = 0;
  let opener;

  // Separate nearby logo buttons in screen pixels without moving their geographic anchors.
  function positionPins() {
    const gap = window.matchMedia('(max-width: 680px)').matches ? 33 : 40;
    const layout = Array.from(pins, ([city, pin]) => {
      const origin = map.latLngToContainerPoint(pin.marker.getLatLng());
      const direction = L.point(venues[city].spread || [0, 0]);
      return { ...pin, origin, direction };
    });
    // Fan out the densest group before resolving collisions at world scale.
    for (const pin of layout) {
      const nearby = layout.filter(other => pin.origin.distanceTo(other.origin) < gap).length;
      pin.center = pin.origin.add(pin.direction.multiplyBy(nearby >= 3 ? gap * 0.6 : 0));
    }
    // Push neighbors apart equally, keeping the cluster centered over the venues.
    for (let pass = 0; pass < 20; pass++) {
      let moved = false;
      layout.forEach(({ center }, i) => {
        for (let j = 0; j < i; j++) {
          const other = layout[j].center;
          const distance = center.distanceTo(other);
          if (distance >= gap) continue;
          const push = distance ? center.subtract(other).multiplyBy((gap - distance) / (2 * distance)) : L.point(0, gap / 2);
          other.x -= push.x;
          other.y -= push.y;
          center.x += push.x;
          center.y += push.y;
          moved = true;
        }
      });
      if (!moved) break;
    }
    for (const { marker, button, center, origin } of layout) {
      const offset = center.subtract(origin).round();
      const anchor = marker.getElement();
      anchor.style.setProperty('--length', Math.hypot(offset.x, offset.y) + 'px');
      anchor.style.setProperty('--angle', Math.atan2(offset.y, offset.x) + 'rad');
      button.style.transform = 'translate(-50%, -50%) translate(' + offset.x + 'px,' + offset.y + 'px)';
    }
  }

  map.on('zoomend resize', () => {
    if (map.getZoom() >= 4) states.addTo(map);
    else states.remove();
    positionPins();
    if (!detail.hidden) map.panInside(venues[sequence[index].city].point, { padding: [76, 70] });
  });
  map.on('resize', resetView);
  section.querySelector('.world-view').addEventListener('click', resetView);
  legend.addEventListener('click', () => {
    key.hidden = !key.hidden;
    legend.setAttribute('aria-expanded', String(!key.hidden));
  });

  function hidePreview() {
    preview.hidden = true;
  }

  function showPreview(button, items) {
    preview.replaceChildren();
    for (const item of items) {
      const row = document.createElement('div');
      const year = document.createElement('strong');
      const title = document.createElement('span');
      year.textContent = item.year;
      title.textContent = item.title;
      row.append(year, title);
      preview.append(row);
    }
    preview.hidden = false;

    // The pins can be offset from their coordinates when nearby venues overlap.
    const pin = button.getBoundingClientRect();
    const frame = map.getContainer().getBoundingClientRect();
    const { width, height } = preview.getBoundingClientRect();
    const headerBottom = document.querySelector('.site-header').getBoundingClientRect().bottom;
    const top = Math.max(frame.top, headerBottom) + 8;
    const credit = section.querySelector('.leaflet-control-attribution').getBoundingClientRect();
    const bottom = Math.min(credit.top, window.innerHeight) - 6;
    const right = section.querySelector('.world-view').getBoundingClientRect().left - 8;
    const x = Math.max(frame.left + 8, Math.min(pin.left + (pin.width - width) / 2, right - width));

    // Slide the preview clear of adjacent pins when the map has room.
    const nearby = Array.from(pins.values(), p => p.button.getBoundingClientRect())
      .filter(rect => rect.left < x + width + 6 && rect.right > x - 6);
    const above = pin.top - height - 12;
    const below = pin.bottom + 12;
    let upper = above;
    let lower = below;
    for (const rect of nearby.sort((a, b) => b.top - a.top)) {
      if (rect.bottom + 8 > upper && rect.top < pin.top) upper = rect.top - height - 12;
    }
    for (const rect of nearby.reverse()) {
      if (rect.top - 8 < lower + height && rect.bottom > pin.bottom) lower = rect.bottom + 12;
    }
    // Let tall previews extend slightly above a small map before obscuring other pins.
    const fits = y => y >= top && y + height <= bottom;
    const start = [upper, lower].find(fits)
      ?? (upper >= Math.max(headerBottom + 4, frame.top - 64) ? upper : [above, below].find(fits));
    preview.style.left = (x - frame.left) + 'px';
    preview.style.top = ((start ?? (above >= headerBottom + 4 ? above : below)) - frame.top) + 'px';
  }

  map.on('movestart resize', hidePreview);

  function showEntry(position) {
    index = (position + sequence.length) % sequence.length;
    const { city, node } = sequence[index];
    detail.querySelector('img').src = pins.get(city).button.querySelector('img').src;
    detail.querySelector('.detail-city').textContent = city;
    detail.querySelector('.detail-position').textContent = (index + 1) + ' / ' + sequence.length;
    prev.hidden = next.hidden = sequence.length === 1;
    content.replaceChildren(...Array.from(node.children, child => child.cloneNode(true)));
    content.scrollTop = 0;
    for (const [name, pin] of pins) {
      pin.button.setAttribute('aria-pressed', String(city === name));
      pin.marker.setZIndexOffset(city === name ? 500 : 0);
    }
    const marker = pins.get(city).marker;
    map.panInside(marker.getLatLng(), { padding: [76, 70] });
    detail.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }

  function openEntries(items, source) {
    hidePreview();
    sequence = items;
    opener = source;
    overview.hidden = true;
    detail.hidden = false;
    showEntry(0);
    close.focus({ preventScroll: true });
  }

  function closeEntry() {
    if (detail.hidden) return;
    detail.hidden = true;
    overview.hidden = false;
    for (const pin of pins.values()) {
      pin.button.setAttribute('aria-pressed', 'false');
      pin.marker.setZIndexOffset(0);
    }
    opener.focus({ preventScroll: true });
  }

  prev.addEventListener('click', () => showEntry(index - 1));
  next.addEventListener('click', () => showEntry(index + 1));
  close.addEventListener('click', closeEntry);
  browse.addEventListener('click', () => openEntries(matches, browse));
  section.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      closeEntry();
      hidePreview();
    }
  });
  map.on('click', closeEntry);

  function addPin(city, items) {
    const { point, logo, host } = venues[city];
    const formats = new Set(items.map(entry => entry.type));
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'venue-pin ' + (formats.size > 1 ? 'both' : items[0].type.toLowerCase());
    const titles = items.map(item => item.year + ' ' + item.title);
    button.setAttribute('aria-label', [city, host, ...titles].join(' · '));
    button.setAttribute('aria-pressed', 'false');
    const image = document.createElement('img');
    image.src = logo === 'mst' ? 'assets/images/mst-logo.png' : 'assets/images/pins/' + logo + '.png';
    image.alt = '';
    button.append(image);
    if (items.length > 1) button.dataset.count = items.length;
    const marker = L.marker(point, {
      icon: L.divIcon({ className: 'pin-anchor', html: button, iconSize: [0, 0] }),
      keyboard: false,
      interactive: false
    }).addTo(map);
    L.DomEvent.disableClickPropagation(button);
    button.addEventListener('click', () => openEntries(items, button));
    button.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'touch') showPreview(button, items);
    });
    button.addEventListener('pointerleave', hidePreview);
    button.addEventListener('focus', () => {
      if (!button.matches(':focus-visible')) return;
      map.panInside(point, { padding: [70, 70], animate: false });
      showPreview(button, items);
    });
    button.addEventListener('blur', hidePreview);
    pins.set(city, { marker, button });
  }

  function update() {
    hidePreview();
    matches = entries.filter(entry =>
      filter === 'All' || entry.type === filter || (filter === 'Invited' && entry.invited));
    for (const { marker } of pins.values()) marker.remove();
    pins.clear();
    for (const city of Object.keys(venues)) {
      const atCity = matches.filter(entry => entry.city === city);
      if (atCity.length) addPin(city, atCity);
    }
    positionPins();
    for (const button of filters) {
      button.setAttribute('aria-pressed', String(button.textContent === filter));
    }
    const oral = matches.filter(entry => entry.type === 'Oral').length;
    const invited = matches.filter(entry => entry.invited).length;
    const posters = matches.length - oral;
    const totals = section.querySelector('.map-totals');
    totals.innerHTML = matches.length
      ? `<b>${oral}</b> oral · <b>${posters}</b> poster${posters === 1 ? '' : 's'} · <b>${invited}</b> invited · <b>${pins.size}</b> ${pins.size === 1 ? 'city' : 'cities'}`
      : 'No matching presentations';
    browse.hidden = !matches.length;
    if (pins.size && [...pins.values()].some(pin => !map.getBounds().contains(pin.marker.getLatLng()))) {
      resetView();
    }
  }

  for (const button of filters) {
    button.addEventListener('click', () => {
      filter = button.textContent;
      update();
    });
  }
  update();
})();
