
/**
 * OneNote Shape Studio - Task Pane UI Controller
 * Combined Shape Library + UI Controller
 */

import { EXTRA_SHAPES } from '../modules/shape-library-extra.js';
import { SHAPE_LIBRARY } from '../modules/shape-library.js';

const STORAGE_KEYS = {
  THEME: 'oss_theme_v1',
  FAVORITES: 'oss_favorites_v1',
  RECENT: 'oss_recent_v1',
  CUSTOM_SHAPES: 'oss_custom_shapes_v1'
};

/* ---------------- Application State ---------------- */

const state = {
  hostInfo: {
    inOneNote: false,
    platform: 'Web Browser',
    apiSupported: false
  },

  shapes: [...SHAPE_LIBRARY, ...EXTRA_SHAPES],

  activeCategory: 'all',
  searchQuery: '',
  selectedShapeId: '3d-cube',

  favorites: new Set(
    JSON.parse(
      localStorage.getItem(STORAGE_KEYS.FAVORITES) ||
      '["3d-cube","flow-decision"]'
    )
  ),

  recent: JSON.parse(
    localStorage.getItem(STORAGE_KEYS.RECENT) || '["3d-cube"]'
  ),

  dockExpanded: true,

  style: {
    fillMode: 'solid',
    fillColor: '#0078D4',
    accentColor: '#50E6FF',
    strokeColor: '#004578',
    strokeWidth: 2,
    strokeStyle: 'solid',
    width: 180,
    height: 180,
    aspectLocked: true,
    rotation: 0,
    opacity: 100,
    shadow: false
  }
};

/* ---------------- Utility Helpers ---------------- */

function darkenHex(hex, amount = 0.25) {
  const clean = hex.replace('#', '');

  if (clean.length !== 6) return hex;

  const num = parseInt(clean, 16);

  const r = Math.max(
    0,
    Math.round(((num >> 16) & 255) * (1 - amount))
  );

  const g = Math.max(
    0,
    Math.round(((num >> 8) & 255) * (1 - amount))
  );

  const b = Math.max(
    0,
    Math.round((num & 255) * (1 - amount))
  );

  return `#${((1 << 24) + (r << 16) + (g << 8) + b)
    .toString(16)
    .slice(1)}`;
}

function showToast(message, type = 'info') {
  const container = document.getElementById('toast-region');

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;

  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3400);
}

/* ---------------- SVG Builder ---------------- */

function buildShapeSvg(
  shape,
  customStyle = state.style,
  forThumbnail = false
) {
  const st = customStyle;
  const uid = `${shape.id}-${forThumbnail ? 'th' : 'pv'}`;

  const opacity = forThumbnail ? 1 : st.opacity / 100;
  const strokeWidth = forThumbnail ? 2 : st.strokeWidth;

  const dashArray =
    st.strokeStyle === 'dashed'
      ? '6,4'
      : st.strokeStyle === 'dotted'
        ? '2,3'
        : 'none';

  let fillVal = st.fillColor;

  if (!forThumbnail) {
    if (st.fillMode === 'none') {
      fillVal = 'none';
    }

    if (st.fillMode === 'gradient') {
      fillVal = `url(#grad-${uid})`;
    }
  }

  const filterAttr =
    !forThumbnail && st.shadow
      ? `filter="url(#shadow-${uid})"`
      : '';

  const transformAttr =
    !forThumbnail && st.rotation !== 0
      ? `transform="rotate(${st.rotation} 50 50)"`
      : '';

  const attrs = [
    `fill="${fillVal}"`,
    `stroke="${st.strokeColor}"`,
    `stroke-width="${strokeWidth}"`,
    dashArray !== 'none'
      ? `stroke-dasharray="${dashArray}"`
      : '',
    `opacity="${opacity}"`,
    `stroke-linejoin="round"`
  ]
    .filter(Boolean)
    .join(' ');

  const renderContext = {
    attrs,
    fill: fillVal,
    accent: st.accentColor,
    shadeDark: darkenHex(st.fillColor, 0.28),
    stroke: st.strokeColor,
    strokeWidth,
    dashArray,
    opacity
  };

  const w = forThumbnail ? 44 : st.width;
  const h = forThumbnail ? 44 : st.height;

  return `
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      width="${w}"
      height="${h}"
    >
      <defs>
        <linearGradient
          id="grad-${uid}"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stop-color="${st.accentColor}"/>
          <stop offset="100%" stop-color="${st.fillColor}"/>
        </linearGradient>

        <filter
          id="shadow-${uid}"
          x="-20%"
          y="-20%"
          width="140%"
          height="140%"
        >
          <feDropShadow
            dx="2"
            dy="3"
            stdDeviation="2.5"
            flood-color="#000000"
            flood-opacity="0.28"
          />
        </filter>
      </defs>

      <g ${filterAttr} ${transformAttr}>
        ${shape.render(renderContext)}
      </g>
    </svg>
  `.trim();
}

/* ---------------- Gallery Filtering ---------------- */

function getFilteredShapes() {
  const q = state.searchQuery.trim().toLowerCase();

  return state.shapes.filter((shape) => {
    if (
      state.activeCategory === 'favorites' &&
      !state.favorites.has(shape.id)
    ) {
      return false;
    }

    if (
      state.activeCategory === 'recent' &&
      !state.recent.includes(shape.id)
    ) {
      return false;
    }

    if (
      !['all', 'favorites', 'recent'].includes(state.activeCategory) &&
      shape.category !== state.activeCategory
    ) {
      return false;
    }

    if (!q) return true;

    return (
      shape.name.toLowerCase().includes(q) ||
      shape.category.toLowerCase().includes(q) ||
      (
        shape.tags &&
        shape.tags.some((tag) =>
          tag.toLowerCase().includes(q)
        )
      )
    );
  });
}

/* ---------------- Gallery Rendering ---------------- */

function renderGallery() {
  const grid = document.getElementById('shape-grid');
  const emptyState = document.getElementById('empty-state');
  const countBadge = document.getElementById('shape-count');
  const heading = document.getElementById('gallery-heading');

  const activeTabEl = document.querySelector(
    `.cat-pill[data-category="${state.activeCategory}"]`
  );

  heading.textContent = activeTabEl
    ? activeTabEl.textContent.replace('★ ', '')
    : 'Shapes';

  const list = getFilteredShapes();

  countBadge.textContent =
    `${list.length} shape${list.length === 1 ? '' : 's'}`;

  if (list.length === 0) {
    grid.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');

  const frag = document.createDocumentFragment();

  for (const shape of list) {
    const card = document.createElement('div');

    card.className =
      `shape-card${shape.id === state.selectedShapeId ? ' selected' : ''}`;

    card.dataset.shapeId = shape.id;
    card.setAttribute('role', 'option');

    card.setAttribute(
      'aria-selected',
      String(shape.id === state.selectedShapeId)
    );

    card.title = `${shape.name} (${shape.category})`;

    const isFav = state.favorites.has(shape.id);

    card.innerHTML = `
      <button
        type="button"
        class="fav-star ${isFav ? 'is-fav' : ''}"
        data-fav-id="${shape.id}"
        title="Toggle Favorite"
        aria-label="Favorite ${shape.name}"
      >★</button>

      <div class="shape-thumb">
        ${buildShapeSvg(shape, state.style, true)}
      </div>

      <span class="shape-label">${shape.name}</span>
    `;

    frag.appendChild(card);
  }

  grid.innerHTML = '';
  grid.appendChild(frag);
}

/* ---------------- Live Preview ---------------- */

function renderLivePreview() {
  const shape =
    state.shapes.find(
      (s) => s.id === state.selectedShapeId
    ) || state.shapes[0];

  if (!shape) return;

  document.getElementById('selected-shape-name').textContent =
    shape.name;

  document.getElementById('selected-shape-cat').textContent =
    shape.category.toUpperCase();

  document.getElementById('live-preview-container').innerHTML =
    buildShapeSvg(shape, state.style, false);

  document.getElementById('preview-dims-label').textContent =
    `${state.style.width} × ${state.style.height} px`;
}

/* ---------------- Custom SVG Sanitizer ---------------- */

function sanitizeSvgMarkup(rawSvg) {
  const parser = new DOMParser();

  const doc = parser.parseFromString(
    rawSvg,
    'image/svg+xml'
  );

  const parserError = doc.querySelector('parsererror');

  if (parserError) {
    throw new Error('Invalid XML/SVG syntax.');
  }

  const svgEl = doc.querySelector('svg');

  if (!svgEl) {
    throw new Error('No <svg> root element found.');
  }

  const blockedTags = [
    'script',
    'foreignObject',
    'iframe',
    'object',
    'embed',
    'link',
    'style'
  ];

  blockedTags.forEach((tag) => {
    svgEl.querySelectorAll(tag).forEach((el) => el.remove());
  });

  svgEl.querySelectorAll('*').forEach((el) => {
    for (const attr of [...el.attributes]) {
      const name = attr.name.toLowerCase();
      const val = attr.value.trim().toLowerCase();

      if (
        name.startsWith('on') ||
        val.startsWith('javascript:') ||
        val.startsWith('http')
      ) {
        el.removeAttribute(attr.name);
      }
    }
  });

  if (!svgEl.getAttribute('viewBox')) {
    const w = parseFloat(svgEl.getAttribute('width')) || 100;
    const h = parseFloat(svgEl.getAttribute('height')) || 100;

    svgEl.setAttribute('viewBox', `0 0 ${w} ${h}`);
  }

  return svgEl.innerHTML;
}

/* ---------------- Event Binding ---------------- */

function initEvents() {

  // Theme Toggle

  const savedTheme =
    localStorage.getItem(STORAGE_KEYS.THEME) || 'light';

  applyTheme(savedTheme);

  document
    .getElementById('btn-theme-toggle')
    .addEventListener('click', () => {

      const current =
        document.documentElement.getAttribute('data-theme');

      applyTheme(
        current === 'dark' ? 'light' : 'dark'
      );
    });

  // Search Input

  const searchInput =
    document.getElementById('search-input');

  const clearBtn =
    document.getElementById('btn-clear-search');

  searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;

    clearBtn.classList.toggle(
      'hidden',
      !state.searchQuery
    );

    renderGallery();
  });

  clearBtn.addEventListener('click', () => {
    state.searchQuery = '';
    searchInput.value = '';

    clearBtn.classList.add('hidden');

    renderGallery();
  });

  // Reset Filters

  document
    .getElementById('btn-reset-filters')
    .addEventListener('click', () => {

      state.searchQuery = '';
      state.activeCategory = 'all';

      searchInput.value = '';

      clearBtn.classList.add('hidden');

      document.querySelectorAll('.cat-pill').forEach((btn) => {
        btn.classList.toggle(
          'active',
          btn.dataset.category === 'all'
        );
      });

      renderGallery();
    });

  // Category Pills

  document
    .getElementById('category-tabs')
    .addEventListener('click', (e) => {

      const pill = e.target.closest('.cat-pill');

      if (!pill) return;

      state.activeCategory = pill.dataset.category;

      document.querySelectorAll('.cat-pill').forEach((btn) => {
        const active = btn === pill;

        btn.classList.toggle('active', active);

        btn.setAttribute(
          'aria-selected',
          String(active)
        );
      });

      renderGallery();
    });

  // Gallery Selection & Favorites

  document
    .getElementById('shape-grid')
    .addEventListener('click', (e) => {

      const favBtn = e.target.closest('[data-fav-id]');

      if (favBtn) {
        e.stopPropagation();

        const id = favBtn.dataset.favId;

        if (state.favorites.has(id)) {
          state.favorites.delete(id);
        } else {
          state.favorites.add(id);
        }

        localStorage.setItem(
          STORAGE_KEYS.FAVORITES,
          JSON.stringify([...state.favorites])
        );

        renderGallery();
        return;
      }

      const card = e.target.closest('.shape-card');

      if (!card) return;

      state.selectedShapeId = card.dataset.shapeId;

      state.recent = [
        state.selectedShapeId,
        ...state.recent.filter(
          (id) => id !== state.selectedShapeId
        )
      ].slice(0, 12);

      localStorage.setItem(
        STORAGE_KEYS.RECENT,
        JSON.stringify(state.recent)
      );

      renderGallery();
      renderLivePreview();
    });

  // Dock Expand / Collapse

  document
    .getElementById('btn-toggle-dock')
    .addEventListener('click', (e) => {

      state.dockExpanded = !state.dockExpanded;

      document
        .getElementById('dock-body')
        .classList.toggle(
          'hidden',
          !state.dockExpanded
        );

      e.currentTarget.setAttribute(
        'aria-expanded',
        String(state.dockExpanded)
      );
    });

  // Subtabs

  document.querySelectorAll('.subtab').forEach((tab) => {
    tab.addEventListener('click', () => {

      document.querySelectorAll('.subtab').forEach((t) => {
        t.classList.remove('active');
      });

      tab.classList.add('active');

      const target = tab.dataset.subtab;

      document
        .getElementById('subtab-style')
        .classList.toggle('hidden', target !== 'style');

      document
        .getElementById('subtab-transform')
        .classList.toggle('hidden', target !== 'transform');
    });
  });

  // Quick Palette Swatches

  document
    .getElementById('palette-swatches')
    .addEventListener('click', (e) => {

      const swatch = e.target.closest('.swatch');

      if (!swatch) return;

      state.style.fillColor = swatch.dataset.fill;
      state.style.strokeColor = swatch.dataset.stroke;

      document.getElementById('ctrl-fill-color').value =
        swatch.dataset.fill;

      document.getElementById('val-fill-color').textContent =
        swatch.dataset.fill;

      document.getElementById('ctrl-stroke-color').value =
        swatch.dataset.stroke;

      document.getElementById('val-stroke-color').textContent =
        swatch.dataset.stroke;

      renderLivePreview();
    });

  // Fill Mode

  document
    .getElementById('ctrl-fill-mode')
    .addEventListener('change', (e) => {

      state.style.fillMode = e.target.value;

      renderLivePreview();
    });

  // Fill Color

  document
    .getElementById('ctrl-fill-color')
    .addEventListener('input', (e) => {

      state.style.fillColor = e.target.value.toUpperCase();

      document.getElementById('val-fill-color').textContent =
        state.style.fillColor;

      renderLivePreview();
    });

  // Accent Color

  document
    .getElementById('ctrl-accent-color')
    .addEventListener('input', (e) => {

      state.style.accentColor = e.target.value.toUpperCase();

      document.getElementById('val-accent-color').textContent =
        state.style.accentColor;

      renderLivePreview();
    });

  // Stroke Color

  document
    .getElementById('ctrl-stroke-color')
    .addEventListener('input', (e) => {

      state.style.strokeColor = e.target.value.toUpperCase();

      document.getElementById('val-stroke-color').textContent =
        state.style.strokeColor;

      renderLivePreview();
    });

  // Stroke Width

  document
    .getElementById('ctrl-stroke-width')
    .addEventListener('input', (e) => {

      state.style.strokeWidth = parseFloat(e.target.value);

      document.getElementById('val-stroke-width').textContent =
        e.target.value;

      renderLivePreview();
    });

  // Stroke Style

  document
    .getElementById('ctrl-stroke-style')
    .addEventListener('change', (e) => {

      state.style.strokeStyle = e.target.value;

      renderLivePreview();
    });

  // Shadow

  document
    .getElementById('ctrl-shadow')
    .addEventListener('change', (e) => {

      state.style.shadow = e.target.checked;

      renderLivePreview();
    });

  // Aspect Lock

  document
    .getElementById('ctrl-aspect-lock')
    .addEventListener('change', (e) => {

      state.style.aspectLocked = e.target.checked;
    });

  // Width

  document
    .getElementById('ctrl-width')
    .addEventListener('input', (e) => {

      const val = Math.max(
        24,
        Math.min(2048, parseInt(e.target.value, 10) || 180)
      );

      if (
        state.style.aspectLocked &&
        state.style.width > 0
      ) {
        const ratio =
          state.style.height / state.style.width;

        state.style.height = Math.round(val * ratio);

        document.getElementById('ctrl-height').value =
          state.style.height;
      }

      state.style.width = val;

      renderLivePreview();
    });

  // Height

  document
    .getElementById('ctrl-height')
    .addEventListener('input', (e) => {

      const val = Math.max(
        24,
        Math.min(2048, parseInt(e.target.value, 10) || 180)
      );

      if (
        state.style.aspectLocked &&
        state.style.height > 0
      ) {
        const ratio =
          state.style.width / state.style.height;

        state.style.width = Math.round(val * ratio);

        document.getElementById('ctrl-width').value =
          state.style.width;
      }

      state.style.height = val;

      renderLivePreview();
    });

  // Rotation

  document
    .getElementById('ctrl-rotation')
    .addEventListener('input', (e) => {

      state.style.rotation = parseInt(e.target.value, 10);

      document.getElementById('val-rotation').textContent =
        e.target.value;

      renderLivePreview();
    });

  // Opacity

  document
    .getElementById('ctrl-opacity')
    .addEventListener('input', (e) => {

      state.style.opacity = parseInt(e.target.value, 10);

      document.getElementById('val-opacity').textContent =
        e.target.value;

      renderLivePreview();
    });

  // Custom SVG Modal

  const modal =
    document.getElementById('modal-svg-import');

  document
    .getElementById('btn-import-svg')
    .addEventListener('click', () => {
      modal.classList.remove('hidden');
    });

  document
    .getElementById('btn-close-modal')
    .addEventListener('click', () => {
      modal.classList.add('hidden');
    });

  document
    .getElementById('btn-cancel-import')
    .addEventListener('click', () => {
      modal.classList.add('hidden');
    });

  // SVG File Upload

  document
    .getElementById('file-svg-upload')
    .addEventListener('change', async (e) => {

      const file = e.target.files?.[0];

      if (!file) return;

      const text = await file.text();

      document.getElementById('textarea-svg-code').value =
        text;
    });

  // Confirm SVG Import

  document
    .getElementById('btn-confirm-import')
    .addEventListener('click', () => {

      const raw = document
        .getElementById('textarea-svg-code')
        .value.trim();

      if (!raw) {
        showToast(
          'Please upload or paste SVG markup first.',
          'error'
        );
        return;
      }

      try {
        const innerSvg = sanitizeSvgMarkup(raw);

        const customId = `custom-${Date.now()}`;

        state.shapes.unshift({
          id: customId,
          name: `Custom SVG #${state.shapes.length + 1}`,
          category: 'basic',
          tags: ['custom', 'imported', 'svg'],
          render: () => innerSvg
        });

        state.selectedShapeId = customId;

        modal.classList.add('hidden');

        document.getElementById('textarea-svg-code').value = '';

        renderGallery();
        renderLivePreview();

        showToast(
          'Sanitized custom SVG added to gallery.',
          'success'
        );

      } catch (err) {
        showToast(err.message, 'error');
      }
    });

  // OneNote Insert Placeholder

  document
    .getElementById('btn-insert-onenote')
    .addEventListener('click', () => {

      if (!state.hostInfo.inOneNote) {
        showToast(
          'Standalone Web Mode: Use SVG or PNG export below to insert into OneNote.',
          'info'
        );
        return;
      }

      showToast(
        'Ready for Stage 6 OneNote insertion pipeline.',
        'success'
      );
    });

  // Export SVG

  document
    .getElementById('btn-export-svg')
    .addEventListener('click', () => {

      const shape = state.shapes.find(
        (s) => s.id === state.selectedShapeId
      );

      if (!shape) return;

      const svgCode = buildShapeSvg(
        shape,
        state.style,
        false
      );

      const blob = new Blob(
        [svgCode],
        { type: 'image/svg+xml;charset=utf-8' }
      );

      const url = URL.createObjectURL(blob);

      const a = document.createElement('a');

      a.href = url;
      a.download = `${shape.id}.svg`;

      a.click();

      URL.revokeObjectURL(url);

      showToast(
        `Exported ${shape.id}.svg`,
        'success'
      );
    });

  // PNG Export

  document
    .getElementById('btn-export-png')
    .addEventListener('click', () => {

      let svgUrl = null;
      let pngUrl = null;

      try {
        const svgElement = document.querySelector(
          '#live-preview-container svg'
        );

        if (!svgElement) {
          showToast('Please select a shape first.', 'error');
          return;
        }

        const svgData = new XMLSerializer()
          .serializeToString(svgElement);

        const svgBlob = new Blob(
          [svgData],
          { type: 'image/svg+xml;charset=utf-8' }
        );

        svgUrl = URL.createObjectURL(svgBlob);

        const image = new Image();

        image.onload = () => {
          try {
            const scale = 3;

            const canvas = document.createElement('canvas');

            canvas.width = state.style.width * scale;
            canvas.height = state.style.height * scale;

            const context = canvas.getContext('2d');

            if (!context) {
              throw new Error('Canvas is not supported.');
            }

            context.scale(scale, scale);
            context.drawImage(
              image,
              0,
              0,
              state.style.width,
              state.style.height
            );

            canvas.toBlob((blob) => {
              if (!blob) {
                showToast('PNG export failed.', 'error');
                URL.revokeObjectURL(svgUrl);
                return;
              }

              pngUrl = URL.createObjectURL(blob);

              const link = document.createElement('a');

              const shape = state.shapes.find(
                (s) => s.id === state.selectedShapeId
              );

              link.href = pngUrl;
              link.download = `${shape?.id || 'shape-studio'}.png`;

              document.body.appendChild(link);
              link.click();
              link.remove();

              URL.revokeObjectURL(pngUrl);
              URL.revokeObjectURL(svgUrl);

              showToast(
                'PNG exported successfully!',
                'success'
              );

            }, 'image/png');

          } catch (error) {
            console.error('PNG canvas error:', error);

            if (svgUrl) URL.revokeObjectURL(svgUrl);
            if (pngUrl) URL.revokeObjectURL(pngUrl);

            showToast('PNG export failed.', 'error');
          }
        };

        image.onerror = () => {
          if (svgUrl) URL.revokeObjectURL(svgUrl);

          showToast(
            'Unable to convert SVG to PNG.',
            'error'
          );
        };

        image.src = svgUrl;

      } catch (error) {
        console.error('PNG export error:', error);

        if (svgUrl) URL.revokeObjectURL(svgUrl);
        if (pngUrl) URL.revokeObjectURL(pngUrl);

        showToast('PNG export failed.', 'error');
      }
    });

    // Custom Shape Creator
const customModal = document.getElementById('modal-custom-shape');

document.getElementById('btn-open-custom')
  .addEventListener('click', () => {
    customModal.classList.remove('hidden');
  });

document.getElementById('btn-close-custom')
  .addEventListener('click', () => {
    customModal.classList.add('hidden');
  });

document.getElementById('btn-cancel-custom')
  .addEventListener('click', () => {
    customModal.classList.add('hidden');
  });

document.getElementById('btn-save-custom')
  .addEventListener('click', () => {
    const name = document.getElementById('custom-shape-name').value.trim();
    const path = document.getElementById('custom-shape-path').value.trim();

    if (!name || !path) {
      showToast('Enter a shape name and SVG path.', 'error');
      return;
    }

    if (!/^[Mm]/.test(path) || !/^[MmLlHhVvCcSsQqTtAaZz0-9eE+.,\s-]+$/.test(path)) {
      showToast('Invalid SVG path data.', 'error');
      return;
    }

    const id = 'custom-' + Date.now();

    const customShape = {
      id,
      name,
      category: 'basic',
      tags: ['custom', 'user-created'],
      render: (s) => `
        <svg viewBox="0 0 100 100"
             xmlns="http://www.w3.org/2000/svg">
          <path d="${path}"
                fill="${s.fill}"
                stroke="${s.stroke}"
                stroke-width="${s.strokeWidth}"
                opacity="${s.opacity}"/>
        </svg>
      `
    };

    state.shapes.push(customShape);
    renderGallery();

    customModal.classList.add('hidden');

    document.getElementById('custom-shape-name').value = '';
    document.getElementById('custom-shape-path').value = '';

    showToast('Custom shape added!', 'success');
  });
} // End of initEvents()

/* ---------------- Theme ---------------- */

function applyTheme(theme) {

  document.documentElement.setAttribute(
    'data-theme',
    theme
  );

  localStorage.setItem(
    STORAGE_KEYS.THEME,
    theme
  );

  document
    .getElementById('icon-theme-moon')
    .classList.toggle('hidden', theme === 'dark');

  document
    .getElementById('icon-theme-sun')
    .classList.toggle('hidden', theme !== 'dark');
}

/* ---------------- Office.js Bootstrap ---------------- */

function updateHostBadge() {

  const badge =
    document.getElementById('host-status');

  const insertBtn =
    document.getElementById('btn-insert-onenote');

  if (state.hostInfo.inOneNote) {

    badge.textContent =
      `OneNote (${state.hostInfo.platform})`;

    insertBtn.disabled = false;

  } else {

    badge.textContent =
      'Standalone Web Mode';

    insertBtn.title =
      'Direct insertion requires OneNote. Use SVG export in standalone browser mode.';
  }
}

/* ---------------- Start Application ---------------- */

function startApp() {

  initEvents();

  updateHostBadge();

  renderGallery();

  renderLivePreview();

  console.log(
    'OneNote Shape Studio loaded successfully.'
  );

  console.log(
    'Original shapes:',
    SHAPE_LIBRARY.length
  );

  console.log(
    'Extra shapes:',
    EXTRA_SHAPES.length
  );

  console.log(
    'Total shapes:',
    state.shapes.length
  );
}

/* ---------------- Office.js Initialization ---------------- */

if (
  typeof Office !== 'undefined' &&
  Office.onReady
) {

  Office.onReady((info) => {

    if (
      info &&
      info.host === Office.HostType.OneNote
    ) {

      state.hostInfo.inOneNote = true;

      state.hostInfo.platform =
        String(info.platform || 'Desktop/Web');

      state.hostInfo.apiSupported =
        Office.context &&
        Office.context.requirements
          ? Office.context.requirements.isSetSupported(
              'OneNoteApi',
              '1.1'
            )
          : false;
    }

    startApp();
  });

} else {

  // Standalone browser fallback

  window.addEventListener(
    'DOMContentLoaded',
    startApp
  );
}
