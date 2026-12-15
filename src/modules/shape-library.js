
/**
 * OneNote Shape Studio
 * Stage 3 — Shape Library
 * Reusable SVG shape definitions.
 */

export const SHAPE_LIBRARY = [
  // BASIC SHAPES
  {
    id: 'basic-rect',
    name: 'Rectangle',
    category: 'basic',
    tags: ['box', 'square', 'quadrilateral'],
    render: (s) => `<rect x="14" y="24" width="72" height="52" ${s.attrs}/>`
  },
  {
    id: 'basic-rounded-rect',
    name: 'Rounded Rectangle',
    category: 'basic',
    tags: ['rounded', 'box'],
    render: (s) => `<rect x="14" y="24" width="72" height="52" rx="10" ${s.attrs}/>`
  },
  {
    id: 'basic-circle',
    name: 'Circle',
    category: 'basic',
    tags: ['round', 'ellipse'],
    render: (s) => `<circle cx="50" cy="50" r="36" ${s.attrs}/>`
  },
  {
    id: 'basic-ellipse',
    name: 'Ellipse',
    category: 'basic',
    tags: ['oval', 'round'],
    render: (s) => `<ellipse cx="50" cy="50" rx="40" ry="25" ${s.attrs}/>`
  },
  {
    id: 'basic-triangle',
    name: 'Triangle',
    category: 'basic',
    tags: ['polygon', 'three-sided'],
    render: (s) => `<polygon points="50,12 90,86 10,86" ${s.attrs}/>`
  },
  {
    id: 'basic-right-triangle',
    name: 'Right Triangle',
    category: 'basic',
    tags: ['triangle', 'geometry'],
    render: (s) => `<polygon points="15,15 15,85 85,85" ${s.attrs}/>`
  },
  {
    id: 'basic-diamond',
    name: 'Diamond',
    category: 'basic',
    tags: ['rhombus', 'geometry'],
    render: (s) => `<polygon points="50,8 92,50 50,92 8,50" ${s.attrs}/>`
  },
  {
    id: 'basic-pentagon',
    name: 'Pentagon',
    category: 'basic',
    tags: ['polygon', 'five-sided'],
    render: (s) => `<polygon points="50,8 91,38 76,88 24,88 9,38" ${s.attrs}/>`
  },
  {
    id: 'basic-hexagon',
    name: 'Hexagon',
    category: 'basic',
    tags: ['polygon', 'six-sided'],
    render: (s) => `<polygon points="25,12 75,12 94,50 75,88 25,88 6,50" ${s.attrs}/>`
  },
  {
    id: 'basic-octagon',
    name: 'Octagon',
    category: 'basic',
    tags: ['polygon', 'eight-sided'],
    render: (s) => `<polygon points="30,8 70,8 92,30 92,70 70,92 30,92 8,70 8,30" ${s.attrs}/>`
  },

  // LINES AND ARROWS
  {
    id: 'line-horizontal',
    name: 'Horizontal Line',
    category: 'lines',
    tags: ['line', 'straight'],
    render: (s) => `<line x1="10" y1="50" x2="90" y2="50" fill="none" stroke="${s.stroke}" stroke-width="${s.strokeWidth}"/>`
  },
  {
    id: 'line-vertical',
    name: 'Vertical Line',
    category: 'lines',
    tags: ['line', 'straight'],
    render: (s) => `<line x1="50" y1="10" x2="50" y2="90" fill="none" stroke="${s.stroke}" stroke-width="${s.strokeWidth}"/>`
  },
  {
    id: 'line-diagonal',
    name: 'Diagonal Line',
    category: 'lines',
    tags: ['line', 'slanted'],
    render: (s) => `<line x1="12" y1="88" x2="88" y2="12" fill="none" stroke="${s.stroke}" stroke-width="${s.strokeWidth}"/>`
  },
  {
    id: 'arrow-right',
    name: 'Right Arrow',
    category: 'arrows',
    tags: ['direction', 'pointer'],
    render: (s) => `<path d="M10 50 H78 M65 36 L80 50 L65 64" fill="none" stroke="${s.stroke}" stroke-width="${s.strokeWidth}" stroke-linecap="round" stroke-linejoin="round"/>`
  },
  {
    id: 'arrow-left',
    name: 'Left Arrow',
    category: 'arrows',
    tags: ['direction', 'pointer'],
    render: (s) => `<path d="M90 50 H22 M35 36 L20 50 L35 64" fill="none" stroke="${s.stroke}" stroke-width="${s.strokeWidth}" stroke-linecap="round" stroke-linejoin="round"/>`
  },

  // FLOWCHART
  {
    id: 'flow-process',
    name: 'Process',
    category: 'flowchart',
    tags: ['flowchart', 'rectangle', 'operation'],
    render: (s) => `<rect x="12" y="25" width="76" height="50" rx="3" ${s.attrs}/>`
  },
  {
    id: 'flow-decision',
    name: 'Decision',
    category: 'flowchart',
    tags: ['diamond', 'condition', 'branch'],
    render: (s) => `<polygon points="50,8 92,50 50,92 8,50" ${s.attrs}/>`
  },
  {
    id: 'flow-start-end',
    name: 'Start / End',
    category: 'flowchart',
    tags: ['terminator', 'oval'],
    render: (s) => `<rect x="10" y="30" width="80" height="40" rx="20" ${s.attrs}/>`
  },
  {
    id: 'flow-document',
    name: 'Document',
    category: 'flowchart',
    tags: ['paper', 'output'],
    render: (s) => `<path d="M15 10 H85 V78 Q65 65 50 82 Q30 65 15 82 Z" ${s.attrs}/>`
  },

  // 3D GEOMETRY
  {
    id: '3d-cube',
    name: '3D Cube',
    category: '3d',
    is3D: true,
    tags: ['hexahedron', 'solid', 'volume'],
    render: (s) => `
      <g stroke="${s.stroke}" stroke-width="${s.strokeWidth}" stroke-linejoin="round">
        <polygon points="50,10 85,30 50,50 15,30" fill="${s.accent}"/>
        <polygon points="15,30 50,50 50,90 15,70" fill="${s.fill}"/>
        <polygon points="85,30 50,50 50,90 85,70" fill="${s.shadeDark}"/>
      </g>`
  },
  {
    id: '3d-cylinder',
    name: '3D Cylinder',
    category: '3d',
    is3D: true,
    tags: ['tube', 'solid', 'volume'],
    render: (s) => `
      <g stroke="${s.stroke}" stroke-width="${s.strokeWidth}">
        <path d="M20 25 V75 A30 12 0 0 0 80 75 V25 Z" fill="${s.fill}"/>
        <ellipse cx="50" cy="25" rx="30" ry="12" fill="${s.accent}"/>
      </g>`
  },
  {
    id: '3d-cone',
    name: '3D Cone',
    category: '3d',
    is3D: true,
    tags: ['solid', 'volume'],
    render: (s) => `
      <g stroke="${s.stroke}" stroke-width="${s.strokeWidth}">
        <path d="M50 10 L15 80 A35 12 0 0 0 85 80 Z" fill="${s.fill}"/>
        <ellipse cx="50" cy="80" rx="35" ry="12" fill="${s.accent}"/>
      </g>`
  },

  // MATHEMATICS
  {
    id: 'math-axes',
    name: 'Coordinate Axes',
    category: 'math',
    tags: ['xy', 'graph', 'cartesian'],
    render: (s) => `
      <g stroke="${s.stroke}" stroke-width="${s.strokeWidth}" fill="none">
        <path d="M50 8 V92 M8 50 H92"/>
        <path d="M44 16 L50 8 L56 16 M84 44 L92 50 L84 56"/>
      </g>`
  },
  {
    id: 'math-plus',
    name: 'Plus',
    category: 'math',
    tags: ['addition', 'operator'],
    render: (s) => `<path d="M50 15 V85 M15 50 H85" stroke="${s.stroke}" stroke-width="${s.strokeWidth * 4}" stroke-linecap="round"/>`
  },
  {
    id: 'math-minus',
    name: 'Minus',
    category: 'math',
    tags: ['subtraction', 'operator'],
    render: (s) => `<path d="M15 50 H85" stroke="${s.stroke}" stroke-width="${s.strokeWidth * 4}" stroke-linecap="round"/>`
  },

  // DECORATIVE
  {
    id: 'star-5',
    name: '5-Point Star',
    category: 'decorative',
    tags: ['star', 'rating'],
    render: (s) => `<polygon points="50,5 61,36 94,36 67,56 77,90 50,70 23,90 33,56 6,36 39,36" ${s.attrs}/>`
  },
  {
    id: 'heart',
    name: 'Heart',
    category: 'decorative',
    tags: ['love', 'symbol'],
    render: (s) => `<path d="M50 88 C10 60 5 35 25 20 C40 10 50 25 50 30 C60 10 85 10 95 30 C110 55 75 78 50 88 Z" ${s.attrs}/>`
  },

  // SCIENCE
  {
    id: 'science-resistor',
    name: 'Resistor',
    category: 'science',
    tags: ['circuit', 'electronics', 'ohm'],
    render: (s) => `<polyline points="8,50 20,50 28,35 38,65 48,35 58,65 68,35 78,50 92,50" fill="none" stroke="${s.stroke}" stroke-width="${s.strokeWidth}" stroke-linejoin="round"/>`
  },
  {
    id: 'science-battery',
    name: 'Battery',
    category: 'science',
    tags: ['circuit', 'cell', 'electricity'],
    render: (s) => `
      <g stroke="${s.stroke}" stroke-width="${s.strokeWidth}" fill="none">
        <path d="M10 50 H35 M35 25 V75 M50 35 V65 M50 50 H90"/>
      </g>`
  },

  // ==========================================
  // STAGE 3 — BATCH 2 (30 ADDITIONAL SHAPES)
  // ==========================================

  // BASIC GEOMETRY (4)
  {
    id: 'basic-parallelogram',
    name: 'Parallelogram',
    category: 'basic',
    tags: ['quadrilateral', 'geometry'],
    render: (s) => `<polygon points="30,15 90,15 70,85 10,85" ${s.attrs}/>`
  },
  {
    id: 'basic-trapezoid',
    name: 'Trapezoid',
    category: 'basic',
    tags: ['quadrilateral', 'geometry'],
    render: (s) => `<polygon points="30,15 70,15 90,85 10,85" ${s.attrs}/>`
  },
  {
    id: 'basic-cross',
    name: 'Cross',
    category: 'basic',
    tags: ['plus', 'geometry'],
    render: (s) => `<path d="M38 10 H62 V38 H90 V62 H62 V90 H38 V62 H10 V38 H38 Z" ${s.attrs}/>`
  },
  {
    id: 'basic-pie',
    name: 'Pie Shape',
    category: 'basic',
    tags: ['circle', 'sector'],
    render: (s) => `<path d="M50 50 L50 10 A40 40 0 1 1 10 50 Z" ${s.attrs}/>`
  },

  // LINES AND ARROWS (4)
  {
    id: 'line-double',
    name: 'Double Line',
    category: 'lines',
    tags: ['parallel', 'line'],
    render: (s) => `<g fill="none" stroke="${s.stroke}" stroke-width="${s.strokeWidth}"><path d="M10 40 H90 M10 60 H90"/></g>`
  },
  {
    id: 'line-zigzag',
    name: 'Zigzag Line',
    category: 'lines',
    tags: ['wave', 'line'],
    render: (s) => `<polyline points="10,50 25,30 40,70 55,30 70,70 90,50" fill="none" stroke="${s.stroke}" stroke-width="${s.strokeWidth}"/>`
  },
  {
    id: 'arrow-double',
    name: 'Double Arrow',
    category: 'arrows',
    tags: ['direction', 'two-way'],
    render: (s) => `<path d="M25 35 L10 50 L25 65 M10 50 H90 M75 35 L90 50 L75 65" fill="none" stroke="${s.stroke}" stroke-width="${s.strokeWidth * 2}" stroke-linejoin="round"/>`
  },
  {
    id: 'arrow-up',
    name: 'Up Arrow',
    category: 'arrows',
    tags: ['direction', 'vertical'],
    render: (s) => `<path d="M50 90 V15 M30 35 L50 15 L70 35" fill="none" stroke="${s.stroke}" stroke-width="${s.strokeWidth * 2}" stroke-linejoin="round"/>`
  },

  // FLOWCHART (5)
  {
    id: 'flow-input',
    name: 'Input / Output',
    category: 'flowchart',
    tags: ['parallelogram', 'data'],
    render: (s) => `<polygon points="25,20 90,20 75,80 10,80" ${s.attrs}/>`
  },
  {
    id: 'flow-database',
    name: 'Database',
    category: 'flowchart',
    tags: ['storage', 'cylinder'],
    render: (s) => `<g fill="${s.fill}" stroke="${s.stroke}" stroke-width="${s.strokeWidth}"><path d="M15 25 V75 C15 90 85 90 85 75 V25"/><ellipse cx="50" cy="25" rx="35" ry="12"/><path d="M15 50 C15 65 85 65 85 50" fill="none"/></g>`
  },
  {
    id: 'flow-predefined',
    name: 'Predefined Process',
    category: 'flowchart',
    tags: ['subroutine', 'process'],
    render: (s) => `<g fill="${s.fill}" stroke="${s.stroke}" stroke-width="${s.strokeWidth}"><rect x="15" y="20" width="70" height="60"/><path d="M27 20 V80 M73 20 V80" fill="none"/></g>`
  },
  {
    id: 'flow-delay',
    name: 'Delay',
    category: 'flowchart',
    tags: ['waiting', 'flowchart'],
    render: (s) => `<path d="M20 20 H50 A30 30 0 0 1 50 80 H20 Z" ${s.attrs}/>`
  },
  {
    id: 'flow-connector',
    name: 'Connector',
    category: 'flowchart',
    tags: ['circle', 'connection'],
    render: (s) => `<circle cx="50" cy="50" r="32" ${s.attrs}/>`
  },

  // 3D GEOMETRY (4)
  {
    id: '3d-sphere',
    name: '3D Sphere',
    category: '3d',
    is3D: true,
    tags: ['ball', 'solid', 'volume'],
    render: (s) => `<circle cx="50" cy="50" r="38" fill="${s.fill}" stroke="${s.stroke}" stroke-width="${s.strokeWidth}"/><ellipse cx="37" cy="32" rx="13" ry="8" fill="${s.accent}" opacity=".8"/>`
  },
  {
    id: '3d-pyramid',
    name: '3D Pyramid',
    category: '3d',
    is3D: true,
    tags: ['square pyramid', 'solid'],
    render: (s) => `<g stroke="${s.stroke}" stroke-width="${s.strokeWidth}"><polygon points="50,10 10,80 50,68" fill="${s.accent}"/><polygon points="50,10 50,68 90,80" fill="${s.fill}"/><polygon points="10,80 50,68 90,80" fill="${s.shadeDark}"/></g>`
  },
  {
    id: '3d-triangular-prism',
    name: 'Triangular Prism',
    category: '3d',
    is3D: true,
    tags: ['prism', 'solid'],
    render: (s) => `<g stroke="${s.stroke}" stroke-width="${s.strokeWidth}"><polygon points="15,65 35,25 55,65" fill="${s.accent}"/><polygon points="55,65 75,25 95,65" fill="${s.fill}"/><path d="M35 25 L75 25 M15 65 L55 65 L95 65" fill="none"/></g>`
  },
  {
    id: '3d-torus',
    name: '3D Torus',
    category: '3d',
    is3D: true,
    tags: ['donut', 'ring', 'solid'],
    render: (s) => `<g fill="none" stroke-width="15"><ellipse cx="50" cy="50" rx="32" ry="22" stroke="${s.fill}"/><path d="M20 50 A30 20 0 0 1 80 50" stroke="${s.accent}" stroke-width="5"/></g>`
  },

  // MATHEMATICS (5)
  {
    id: 'math-equals',
    name: 'Equals',
    category: 'math',
    tags: ['equal', 'operator'],
    render: (s) => `<path d="M15 40 H85 M15 60 H85" stroke="${s.stroke}" stroke-width="${s.strokeWidth * 4}" stroke-linecap="round"/>`
  },
  {
    id: 'math-not-equal',
    name: 'Not Equal',
    category: 'math',
    tags: ['inequality', 'operator'],
    render: (s) => `<g stroke="${s.stroke}" stroke-width="${s.strokeWidth * 3}" stroke-linecap="round"><path d="M15 38 H85 M15 62 H85 M65 15 L35 85"/></g>`
  },
  {
    id: 'math-integral',
    name: 'Integral',
    category: 'math',
    tags: ['calculus', 'integration'],
    render: (s) => `<path d="M65 15 C35 10 55 40 42 70 C35 88 25 88 18 82" fill="none" stroke="${s.stroke}" stroke-width="${s.strokeWidth * 3}"/>`
  },
  {
    id: 'math-summation',
    name: 'Summation',
    category: 'math',
    tags: ['sigma', 'series'],
    render: (s) => `<path d="M78 15 H22 L58 50 L22 85 H78" fill="none" stroke="${s.stroke}" stroke-width="${s.strokeWidth * 3}" stroke-linejoin="round"/>`
  },
  {
    id: 'math-infinity',
    name: 'Infinity',
    category: 'math',
    tags: ['infinite', 'symbol'],
    render: (s) => `<path d="M50 50 C20 10 5 35 15 50 C25 70 40 65 50 50 C65 25 80 30 88 45 C98 65 75 90 50 50" fill="none" stroke="${s.stroke}" stroke-width="${s.strokeWidth * 2.5}"/>`
  },

  // SCIENCE (4)
  {
    id: 'science-lightbulb',
    name: 'Light Bulb',
    category: 'science',
    tags: ['electricity', 'energy', 'physics'],
    render: (s) => `<g stroke="${s.stroke}" stroke-width="${s.strokeWidth}" fill="${s.fill}"><path d="M30 45 A20 20 0 1 1 70 45 Q70 58 60 65 V75 H40 V65 Q30 58 30 45 Z"/><path d="M40 80 H60 M43 86 H57" fill="none"/></g>`
  },
  {
    id: 'science-capacitor',
    name: 'Capacitor',
    category: 'science',
    tags: ['circuit', 'electronics'],
    render: (s) => `<g stroke="${s.stroke}" stroke-width="${s.strokeWidth * 2}" fill="none"><path d="M10 50 H42 M42 25 V75 M58 25 V75 M58 50 H90"/></g>`
  },
  {
    id: 'science-diode',
    name: 'Diode',
    category: 'science',
    tags: ['circuit', 'electronics'],
    render: (s) => `<g stroke="${s.stroke}" stroke-width="${s.strokeWidth * 2}" fill="none"><path d="M10 50 H35 M65 50 H90 M65 25 V75"/><polygon points="35,25 35,75 65,50" fill="${s.fill}"/></g>`
  },
  {
    id: 'science-magnet',
    name: 'Magnet',
    category: 'science',
    tags: ['physics', 'magnetism'],
    render: (s) => `<path d="M25 20 V55 A25 25 0 0 0 75 55 V20" fill="none" stroke="${s.stroke}" stroke-width="14" stroke-linecap="butt"/><path d="M25 10 V30 M75 10 V30" stroke="${s.accent}" stroke-width="14"/>`
  },

  // DECORATIVE (4)
  {
    id: 'decor-hex-star',
    name: 'Six-Point Star',
    category: 'decorative',
    tags: ['star', 'symbol'],
    render: (s) => `<polygon points="50,5 62,36 95,20 76,50 95,80 62,64 50,95 38,64 5,80 24,50 5,20 38,36" ${s.attrs}/>`
  },
  {
    id: 'decor-cloud',
    name: 'Cloud',
    category: 'decorative',
    tags: ['weather', 'callout'],
    render: (s) => `<path d="M25 70 A20 20 0 0 1 25 30 A25 25 0 0 1 75 30 A20 20 0 0 1 78 70 Z" ${s.attrs}/>`
  },
  {
    id: 'decor-lightning',
    name: 'Lightning Bolt',
    category: 'decorative',
    tags: ['energy', 'electricity'],
    render: (s) => `<polygon points="55,5 20,55 45,55 35,95 80,38 55,38" ${s.attrs}/>`
  },
  {
    id: 'decor-speech',
    name: 'Speech Bubble',
    category: 'decorative',
    tags: ['message', 'callout'],
    render: (s) => `<path d="M12 15 H88 V70 H48 L30 88 V70 H12 Z" ${s.attrs}/>`
  }

];
