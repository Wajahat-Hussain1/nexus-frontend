export const NODE_STATS = [
  { label: 'EFFICIENCY', value: '98.4%' },
  { label: 'THERMAL DELTA', value: '-12.6 C' },
  { label: 'SYNC LATENCY', value: '0.8 ms' },
];

export const SLICES = [
  { num: 'A.01', title: 'Core Array', tag: 'A.01 / Compute', heading: 'Core Array', img: '/images/nexus-core.jpg', alt: 'Core processing array',
    text: 'Sixty-four hot-swappable compute blades aligned on a single coherent fabric, tuned for sustained full-load operation.' },
  { num: 'A.02', title: 'Fluidics', tag: 'A.02 / Thermal', heading: 'Fluidics Loop', img: '/images/nexus-flux.jpg', alt: 'Liquid cooling fluidics loop',
    text: 'A sealed dielectric loop moves heat away from silicon at the source, holding the entire rack within a two degree band.' },
  { num: 'A.03', title: 'Power Grid', tag: 'A.03 / Energy', heading: 'Power Grid', img: '/images/nexus-grid.jpg', alt: 'Power distribution grid',
    text: 'Redundant busbars and solid-state switching deliver clean power with zero transfer time when a feed drops.' },
  { num: 'A.04', title: 'Sync Layer', tag: 'A.04 / Network', heading: 'Sync Layer', img: '/images/nexus-sync.jpg', alt: 'Optical interconnect sync layer',
    text: 'Optical interconnects keep every node phase-locked, so distributed workloads behave like a single machine.' },
];

export const TABS = [
  { key: 'core', num: '01.', name: 'CORE', img: '/images/nexus-tab-core.jpg', alt: 'The Nexus core frame', caption: 'FIG. 01 / CORE FRAME',
    text: 'The structural heart of the Nexus. A milled aluminum frame that locates every module to within five microns.' },
  { key: 'fluidics', num: '02.', name: 'FLUIDICS', img: '/images/nexus-tab-fluidics.jpg', alt: 'The Nexus fluidics manifold', caption: 'FIG. 02 / FLUIDICS MANIFOLD',
    text: 'Quick-disconnect manifolds route coolant through the chassis without a single exposed line.' },
  { key: 'sync', num: '03.', name: 'SYNC', img: '/images/nexus-tab-sync.jpg', alt: 'The Nexus sync timing plane', caption: 'FIG. 03 / SYNC TIMING PLANE',
    text: 'A dedicated timing plane distributes a single clock to all nodes, end to end, rack to rack.' },
];
