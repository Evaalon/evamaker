// Paletas de colores premium para el Motor Universal de EvaMakeR
window.EVAMAKER_PALETTES = [
  {
    id: 'terracota',
    name: 'Terracota & Arena',
    badge: 'Cálido',
    isDark: false,
    headerBg: '#9a3412',
    headerText: '#ffffff',
    pageBg: '#fdf6ef',
    cardBg: '#ffffff',
    accent: '#ea580c',
    textColor: '#291811',
    mutedColor: '#6b4c3b'
  },
  {
    id: 'pistacho',
    name: 'Verde Pistacho & Crema',
    badge: 'Premium',
    isDark: false,
    headerBg: '#365314',
    headerText: '#ffffff',
    pageBg: '#f6f9f0',
    cardBg: '#ffffff',
    accent: '#65a30d',
    textColor: '#1a2e05',
    mutedColor: '#4d6136'
  },
  {
    id: 'morado',
    name: 'Morado Real & Lavanda',
    badge: 'Premium',
    isDark: false,
    headerBg: '#4c1d95',
    headerText: '#ffffff',
    pageBg: '#f7f4ff',
    cardBg: '#ffffff',
    accent: '#7c3aed',
    textColor: '#1e1b2e',
    mutedColor: '#5b5375'
  },
  {
    id: 'blanco_grafito',
    name: 'Blanco Puro & Grafito',
    badge: 'Minimal',
    isDark: false,
    headerBg: '#0f172a',
    headerText: '#ffffff',
    pageBg: '#f8fafc',
    cardBg: '#ffffff',
    accent: '#2563eb',
    textColor: '#0f172a',
    mutedColor: '#475569'
  },
  {
    id: 'esmeralda',
    name: 'Verde Esmeralda & Marfil',
    badge: 'Natural',
    isDark: false,
    headerBg: '#065f46',
    headerText: '#ffffff',
    pageBg: '#f2faf6',
    cardBg: '#ffffff',
    accent: '#059669',
    textColor: '#0f2920',
    mutedColor: '#43665a'
  },
  {
    id: 'zafiro',
    name: 'Azul Zafiro & Nieve',
    badge: 'Clínico',
    isDark: false,
    headerBg: '#1e3a8a',
    headerText: '#ffffff',
    pageBg: '#f0f7ff',
    cardBg: '#ffffff',
    accent: '#0284c7',
    textColor: '#0f172a',
    mutedColor: '#475569'
  },
  {
    id: 'industrial',
    name: 'Acero & Amarillo Pro',
    badge: 'Firme',
    isDark: false,
    headerBg: '#1f2937',
    headerText: '#ffffff',
    pageBg: '#f3f4f6',
    cardBg: '#ffffff',
    accent: '#d97706',
    textColor: '#111827',
    mutedColor: '#4b5563'
  },
  {
    id: 'espresso',
    name: 'Café Espresso & Beige',
    badge: 'Artesanal',
    isDark: false,
    headerBg: '#451a03',
    headerText: '#ffffff',
    pageBg: '#faf5ef',
    cardBg: '#ffffff',
    accent: '#b45309',
    textColor: '#27150a',
    mutedColor: '#6c5343'
  },
  {
    id: 'rosa_editorial',
    name: 'Rosa Editorial & Marfil',
    badge: 'Boutique',
    isDark: false,
    headerBg: '#831843',
    headerText: '#ffffff',
    pageBg: '#fdf2f6',
    cardBg: '#ffffff',
    accent: '#db2777',
    textColor: '#2a121d',
    mutedColor: '#704b5c'
  },
  {
    id: 'carbon_neon',
    name: 'Carbón Oscuro & Neón',
    badge: 'Oscuro',
    isDark: true,
    headerBg: '#070b14',
    headerText: '#f8fafc',
    pageBg: '#0b1120',
    cardBg: '#151e32',
    accent: '#06b6d4',
    textColor: '#f1f5f9',
    mutedColor: '#94a3b8'
  },
  {
    id: 'carbon_oro',
    name: 'Negro Carbón & Dorado',
    badge: 'Lujo',
    isDark: true,
    headerBg: '#090909',
    headerText: '#fafaf9',
    pageBg: '#121212',
    cardBg: '#1f1f1f',
    accent: '#eab308',
    textColor: '#f5f5f4',
    mutedColor: '#a8a29e'
  },
  {
    id: 'parrilla_oscura',
    name: 'Carbón & Rojo Fuego',
    badge: 'Oscuro',
    isDark: true,
    headerBg: '#180909',
    headerText: '#fff7ed',
    pageBg: '#141111',
    cardBg: '#221a1a',
    accent: '#ef4444',
    textColor: '#fafaf9',
    mutedColor: '#b5a7a7'
  }
];

window.getPaletteById = function(id) {
  return window.EVAMAKER_PALETTES.find(function(p) { return p.id === id; }) || window.EVAMAKER_PALETTES[0];
};
