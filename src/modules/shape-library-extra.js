
/**
 * OneNote Shape Studio
 * Stage 3 — Extra Shape Library
 * 50 additional SVG shapes.
 */

export const EXTRA_SHAPES = [

  // ==========================================
  // 1. ADVANCED GEOMETRY (8)
  // ==========================================

  {
    id: 'geo-rhombus',
    name: 'Rhombus',
    category: 'basic',
    tags: ['geometry', 'diamond'],
    render: s => `<polygon points="50,5 95,50 50,95 5,50" ${s.attrs}/>`
  },
  {
    id: 'geo-kite',
    name: 'Kite',
    category: 'basic',
    tags: ['geometry', 'quadrilateral'],
    render: s => `<polygon points="50,5 85,45 50,95 15,45" ${s.attrs}/>`
  },
  {
    id: 'geo-iso-trapezoid',
    name: 'Isosceles Trapezoid',
    category: 'basic',
    tags: ['geometry', 'trapezoid'],
    render: s => `<polygon points="30,15 70,15 95,85 5,85" ${s.attrs}/>`
  },
  {
    id: 'geo-pentagram',
    name: 'Pentagram',
    category: 'basic',
    tags: ['geometry', 'star'],
    render: s => `<polygon points="50,3 61,38 98,38 68,60 79,96 50,74 21,96 32,60 2,38 39,38" ${s.attrs}/>`
  },
  {
    id: 'geo-crescent',
    name: 'Crescent',
    category: 'basic',
    tags: ['moon', 'geometry'],
    render: s => `<path d="M72 10 A42 42 0 1 0 72 90 A30 42 0 0 1 72 10 Z" ${s.attrs}/>`
  },
  {
    id: 'geo-ring',
    name: 'Ring',
    category: 'basic',
    tags: ['circle', 'donut'],
    render: s => `<path d="M50 5 A45 45 0 1 1 49.9 5 Z M50 30 A20 20 0 1 0 50.1 30 Z" fill-rule="evenodd" ${s.attrs}/>`
  },
  {
    id: 'geo-semicircle',
    name: 'Semicircle',
    category: 'basic',
    tags: ['geometry', 'half circle'],
    render: s => `<path d="M5 50 A45 45 0 0 1 95 50 Z" ${s.attrs}/>`
  },
  {
    id: 'geo-sector',
    name: 'Circle Sector',
    category: 'basic',
    tags: ['geometry', 'pie'],
    render: s => `<path d="M50 50 L50 5 A45 45 0 0 1 95 50 Z" ${s.attrs}/>`
  },

  // ==========================================
  // 2. 3D GEOMETRY (8)
  // ==========================================

  {
    id: '3d-rectangular-prism',
    name: 'Rectangular Prism',
    category: '3d',
    tags: ['cuboid', 'solid'],
    render: s => `<g ${s.attrs}><path d="M10 30 L65 30 L90 15 L35 15 Z M10 30 L10 80 L65 80 L65 30 M65 30 L90 15 L90 65 L65 80 M10 80 L35 65 L90 65" fill="${s.fill}" stroke="${s.stroke}" stroke-width="${s.strokeWidth}" stroke-linejoin="round"/><path d="M35 15 L35 65" stroke="${s.stroke}" stroke-width="${s.strokeWidth}"/></g>`
  },
  {
    id: '3d-hex-prism',
    name: 'Hexagonal Prism',
    category: '3d',
    tags: ['hexagon', 'solid'],
    render: s => `<g ${s.attrs}><polygon points="25,25 50,12 75,25 75,70 50,83 25,70"/><path d="M25 25 L25 70 M50 12 L50 58 M75 25 L75 70 M25 25 L50 38 L75 25 M50 38 L50 83" fill="none" stroke="${s.stroke}" stroke-width="${s.strokeWidth}"/></g>`
  },
  {
    id: '3d-pentagonal-prism',
    name: 'Pentagonal Prism',
    category: '3d',
    tags: ['pentagon', 'solid'],
    render: s => `<g ${s.attrs}><path d="M50 8 L85 35 L72 78 L28 78 L15 35 Z M50 8 L50 48 L85 75 M15 35 L50 48 L72 78 M28 78 L50 48" fill="none" stroke="${s.stroke}" stroke-width="${s.strokeWidth}"/><path d="M50 8 L85 35 L85 75 L50 48 Z" fill="${s.accent}" opacity=".5"/></g>`
  },
  {
    id: '3d-hemisphere',
    name: 'Hemisphere',
    category: '3d',
    tags: ['sphere', 'solid'],
    render: s => `<g ${s.attrs}><path d="M5 55 A45 45 0 0 1 95 55 Z"/><ellipse cx="50" cy="55" rx="45" ry="12" fill="none" stroke="${s.stroke}" stroke-width="${s.strokeWidth}"/></g>`
  },
  {
    id: '3d-triangular-pyramid',
    name: 'Triangular Pyramid',
    category: '3d',
    tags: ['tetrahedron', 'solid'],
    render: s => `<g ${s.attrs}><path d="M50 8 L8 82 L92 82 Z M50 8 L50 82 M8 82 L70 48 M92 82 L70 48" fill="none" stroke="${s.stroke}" stroke-width="${s.strokeWidth}" stroke-linejoin="round"/><path d="M50 8 L70 48 L92 82 Z" fill="${s.accent}" opacity=".45"/></g>`
  },
  {
    id: '3d-octahedron',
    name: 'Octahedron',
    category: '3d',
    tags: ['solid', 'polyhedron'],
    render: s => `<g ${s.attrs}><path d="M50 5 L90 50 L50 95 L10 50 Z M10 50 L90 50 M50 5 L50 95" fill="none" stroke="${s.stroke}" stroke-width="${s.strokeWidth}"/><path d="M50 5 L50 95 L10 50 Z" fill="${s.accent}" opacity=".5"/></g>`
  },
  {
    id: '3d-dodecahedron',
    name: 'Dodecahedron',
    category: '3d',
    tags: ['solid', 'polyhedron'],
    render: s => `<g ${s.attrs}><path d="M50 5 L82 18 L95 48 L75 83 L50 95 L25 83 L5 48 L18 18 Z M18 18 L50 30 L82 18 M5 48 L50 30 L95 48 M25 83 L50 30 L75 83 M50 95 L50 30" fill="none" stroke="${s.stroke}" stroke-width="${s.strokeWidth}"/></g>`
  },
  {
    id: '3d-frustum',
    name: 'Cone Frustum',
    category: '3d',
    tags: ['cone', 'solid'],
    render: s => `<g ${s.attrs}><ellipse cx="50" cy="25" rx="22" ry="10"/><path d="M28 25 L8 80 M72 25 L92 80" fill="none" stroke="${s.stroke}" stroke-width="${s.strokeWidth}"/><ellipse cx="50" cy="80" rx="42" ry="12" fill="none" stroke="${s.stroke}" stroke-width="${s.strokeWidth}"/></g>`
  },

  // ==========================================
  // 3. FLOWCHART SYMBOLS (8)
  // ==========================================

  {
    id: 'flow-manual-input',
    name: 'Manual Input',
    category: 'flowchart',
    tags: ['flowchart', 'input'],
    render: s => `<path d="M8 30 L92 10 L92 85 L8 85 Z" ${s.attrs}/>`
  },
  {
    id: 'flow-merge',
    name: 'Merge',
    category: 'flowchart',
    tags: ['flowchart', 'merge'],
    render: s => `<path d="M50 5 L95 90 L5 90 Z" ${s.attrs}/>`
  },
  {
    id: 'flow-extract',
    name: 'Extract',
    category: 'flowchart',
    tags: ['flowchart', 'extract'],
    render: s => `<path d="M5 25 L95 25 L50 95 Z" ${s.attrs}/>`
  },
  {
    id: 'flow-sort',
    name: 'Sort',
    category: 'flowchart',
    tags: ['flowchart', 'sort'],
    render: s => `<path d="M50 5 L95 50 L50 95 L5 50 Z" ${s.attrs}/>`
  },
  {
    id: 'flow-stored-data',
    name: 'Stored Data',
    category: 'flowchart',
    tags: ['flowchart', 'storage'],
    render: s => `<path d="M15 15 Q50 5 85 15 L85 85 Q50 95 15 85 Z" ${s.attrs}/>`
  },
  {
    id: 'flow-internal-storage',
    name: 'Internal Storage',
    category: 'flowchart',
    tags: ['flowchart', 'memory'],
    render: s => `<g ${s.attrs}><rect x="10" y="15" width="80" height="70"/><path d="M25 15 V85 M10 30 H90" fill="none" stroke="${s.stroke}" stroke-width="${s.strokeWidth}"/></g>`
  },
  {
    id: 'flow-display',
    name: 'Display',
    category: 'flowchart',
    tags: ['flowchart', 'screen'],
    render: s => `<path d="M10 15 L90 15 L75 85 L25 85 Z" ${s.attrs}/>`
  },
  {
    id: 'flow-off-page',
    name: 'Off Page Connector',
    category: 'flowchart',
    tags: ['flowchart', 'connector'],
    render: s => `<path d="M10 10 H90 V65 L50 95 L10 65 Z" ${s.attrs}/>`
  },

  // ==========================================
  // 4. MATHEMATICAL SYMBOLS (8)
  // ==========================================

  {
    id: 'math-pi',
    name: 'Pi',
    category: 'math',
    tags: ['mathematics', 'greek'],
    render: s => `<text x="50" y="75" text-anchor="middle" font-size="78" font-family="serif" ${s.attrs}>π</text>`
  },
  {
    id: 'math-delta',
    name: 'Delta',
    category: 'math',
    tags: ['mathematics', 'greek'],
    render: s => `<text x="50" y="78" text-anchor="middle" font-size="78" font-family="serif" ${s.attrs}>Δ</text>`
  },
  {
    id: 'math-theta',
    name: 'Theta',
    category: 'math',
    tags: ['mathematics', 'greek'],
    render: s => `<text x="50" y="76" text-anchor="middle" font-size="78" font-family="serif" ${s.attrs}>θ</text>`
  },
  {
    id: 'math-square-root',
    name: 'Square Root',
    category: 'math',
    tags: ['mathematics', 'radical'],
    render: s => `<path d="M5 55 L22 55 L35 85 L55 15 L95 15" ${s.attrs} fill="none"/>`
  },
  {
    id: 'math-percent',
    name: 'Percent',
    category: 'math',
    tags: ['mathematics', 'percentage'],
    render: s => `<text x="50" y="75" text-anchor="middle" font-size="78" font-family="serif" ${s.attrs}>%</text>`
  },
  {
    id: 'math-approx',
    name: 'Approximately Equal',
    category: 'math',
    tags: ['mathematics', 'approximation'],
    render: s => `<text x="50" y="75" text-anchor="middle" font-size="65" font-family="serif" ${s.attrs}>≈</text>`
  },
  {
    id: 'math-less-equal',
    name: 'Less Than or Equal',
    category: 'math',
    tags: ['mathematics', 'comparison'],
    render: s => `<text x="50" y="75" text-anchor="middle" font-size="75" font-family="serif" ${s.attrs}>≤</text>`
  },
  {
    id: 'math-greater-equal',
    name: 'Greater Than or Equal',
    category: 'math',
    tags: ['mathematics', 'comparison'],
    render: s => `<text x="50" y="75" text-anchor="middle" font-size="75" font-family="serif" ${s.attrs}>≥</text>`
  },

  // ==========================================
  // 5. SCIENCE & ELECTRONICS (8)
  // ==========================================

  {
    id: 'science-transistor',
    name: 'Transistor',
    category: 'science',
    tags: ['electronics', 'circuit'],
    render: s => `<g fill="none" stroke="${s.stroke}" stroke-width="${s.strokeWidth}" stroke-linecap="round"><path d="M10 50 H38 M38 25 V75 M38 35 L75 15 M38 65 L75 85 M75 15 H90 M75 85 H90"/><path d="M60 70 L75 85 L58 83" fill="${s.fill}" stroke="${s.stroke}"/></g>`
  },
  {
    id: 'science-led',
    name: 'LED',
    category: 'science',
    tags: ['electronics', 'diode', 'light'],
    render: s => `<g fill="none" stroke="${s.stroke}" stroke-width="${s.strokeWidth}"><path d="M10 50 H35 L65 25 V75 L35 50 H90 M35 50 L65 25 M35 50 L65 75"/><path d="M65 15 L82 5 M78 23 L95 13" stroke="${s.accent}"/></g>`
  },
  {
    id: 'science-switch',
    name: 'Switch',
    category: 'science',
    tags: ['electronics', 'circuit'],
    render: s => `<g fill="none" stroke="${s.stroke}" stroke-width="${s.strokeWidth}" stroke-linecap="round"><path d="M5 65 H25 M75 65 H95 M25 65 L70 25"/><circle cx="25" cy="65" r="5" fill="${s.fill}"/><circle cx="75" cy="65" r="5" fill="${s.fill}"/></g>`
  },
  {
    id: 'science-ground',
    name: 'Ground',
    category: 'science',
    tags: ['electronics', 'electrical'],
    render: s => `<g fill="none" stroke="${s.stroke}" stroke-width="${s.strokeWidth}" stroke-linecap="round"><path d="M50 10 V45 M20 45 H80 M28 58 H72 M38 71 H62 M45 84 H55"/></g>`
  },
  {
    id: 'science-solar-panel',
    name: 'Solar Panel',
    category: 'science',
    tags: ['energy', 'solar'],
    render: s => `<g ${s.attrs}><rect x="10" y="25" width="80" height="50" rx="3"/><path d="M30 25 V75 M50 25 V75 M70 25 V75 M10 50 H90" fill="none" stroke="${s.stroke}" stroke-width="${s.strokeWidth}"/><path d="M50 75 V90 M30 90 H70" fill="none" stroke="${s.stroke}" stroke-width="${s.strokeWidth}"/></g>`
  },
  {
    id: 'science-lamp',
    name: 'Lamp',
    category: 'science',
    tags: ['electricity', 'bulb'],
    render: s => `<g ${s.attrs}><path d="M50 8 A30 30 0 0 0 32 62 L38 72 H62 L68 62 A30 30 0 0 0 50 8 Z"/><path d="M38 78 H62 M40 86 H60 M45 93 H55" fill="none" stroke="${s.stroke}" stroke-width="${s.strokeWidth}"/></g>`
  },
  {
    id: 'science-motor',
    name: 'Motor',
    category: 'science',
    tags: ['electronics', 'electric motor'],
    render: s => `<g ${s.attrs}><circle cx="50" cy="50" r="35"/><text x="50" y="61" text-anchor="middle" font-size="30" fill="${s.stroke}" stroke="none">M</text><path d="M50 5 V15 M50 85 V95" fill="none" stroke="${s.stroke}" stroke-width="${s.strokeWidth}"/></g>`
  },
  {
    id: 'science-speaker',
    name: 'Speaker',
    category: 'science',
    tags: ['electronics', 'sound'],
    render: s => `<g ${s.attrs}><path d="M10 38 H30 L60 15 V85 L30 62 H10 Z"/><path d="M70 35 Q90 50 70 65 M78 20 Q110 50 78 80" fill="none" stroke="${s.stroke}" stroke-width="${s.strokeWidth}"/></g>`
  },

  // ==========================================
  // 6. DECORATIVE SHAPES (6)
  // ==========================================

  {
    id: 'decor-banner',
    name: 'Banner',
    category: 'decorative',
    tags: ['ribbon', 'decoration'],
    render: s => `<path d="M5 15 H95 V75 H5 Z M5 15 L20 45 L5 75 M95 15 L80 45 L95 75" ${s.attrs}/>`
  },
  {
    id: 'decor-ribbon',
    name: 'Ribbon',
    category: 'decorative',
    tags: ['ribbon', 'decoration'],
    render: s => `<path d="M10 10 H90 V65 H65 L75 95 L50 78 L25 95 L35 65 H10 Z" ${s.attrs}/>`
  },
  {
    id: 'decor-bracket',
    name: 'Bracket',
    category: 'decorative',
    tags: ['bracket', 'symbol'],
    render: s => `<path d="M70 5 H35 Q20 5 20 20 V80 Q20 95 35 95 H70" ${s.attrs} fill="none" stroke-linecap="round"/>`
  },
  {
    id: 'decor-brace',
    name: 'Curly Brace',
    category: 'decorative',
    tags: ['brace', 'symbol'],
    render: s => `<path d="M70 5 C30 5 60 40 30 50 C60 60 30 95 70 95" ${s.attrs} fill="none" stroke-linecap="round"/>`
  },
  {
    id: 'decor-thought',
    name: 'Thought Bubble',
    category: 'decorative',
    tags: ['bubble', 'comic'],
    render: s => `<g ${s.attrs}><ellipse cx="53" cy="40" rx="40" ry="30"/><circle cx="25" cy="78" r="7"/><circle cx="12" cy="92" r="4"/></g>`
  },
  {
    id: 'decor-burst',
    name: 'Burst',
    category: 'decorative',
    tags: ['explosion', 'comic'],
    render: s => `<polygon points="50,2 60,30 85,12 75,40 98,50 75,60 90,88 62,75 50,98 38,75 10,88 25,60 2,50 25,40 15,12 40,30" ${s.attrs}/>`
  },

  // ==========================================
  // 7. LINES & ARROWS (4)
  // ==========================================

  {
    id: 'arrow-curved',
    name: 'Curved Arrow',
    category: 'arrows',
    tags: ['arrow', 'curve'],
    render: s => `<g fill="none" stroke="${s.stroke}" stroke-width="${s.strokeWidth}" stroke-linecap="round" stroke-linejoin="round"><path d="M15 75 C15 15 80 15 80 55"/><path d="M65 43 L80 58 L94 42" fill="${s.fill}"/></g>`
  },
  {
    id: 'arrow-up-down',
    name: 'Up Down Arrow',
    category: 'arrows',
    tags: ['arrow', 'vertical'],
    render: s => `<path d="M50 5 L25 30 H40 V70 H25 L50 95 L75 70 H60 V30 H75 Z" ${s.attrs}/>`
  },
  {
    id: 'arrow-left-right',
    name: 'Left Right Arrow',
    category: 'arrows',
    tags: ['arrow', 'horizontal'],
    render: s => `<path d="M5 50 L30 25 V40 H70 V25 L95 50 L70 75 V60 H30 V75 Z" ${s.attrs}/>`
  },
  {
    id: 'line-elbow',
    name: 'Elbow Connector',
    category: 'lines',
    tags: ['connector', 'line'],
    render: s => `<path d="M10 15 H50 V85 H90" ${s.attrs} fill="none" stroke-linecap="round"/>`
  }

];
