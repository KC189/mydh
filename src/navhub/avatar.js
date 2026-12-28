// 默认图标（首字头像）的配色与首字提取
const GRADIENTS = [
  ['#5b8def', '#3d63db'],
  ['#818cf8', '#5b5bd6'],
  ['#a78bfa', '#7c3aed'],
  ['#e879f9', '#a21caf'],
  ['#fb7185', '#e11d48'],
  ['#fb923c', '#ea580c'],
  ['#fbbf24', '#d97706'],
  ['#34d399', '#059669'],
  ['#2dd4bf', '#0d9488'],
  ['#38bdf8', '#0284c7'],
  ['#94a3b8', '#475569'],
];

export const avatarGradient = (title = '') => {
  let hash = 0;
  for (const char of String(title)) hash = (hash * 31 + char.codePointAt(0)) % 100000;
  const [from, to] = GRADIENTS[Math.abs(hash) % GRADIENTS.length];
  return `linear-gradient(135deg, ${from}, ${to})`;
};

export const avatarInitial = (title = '') => (String(title).trim()[0] || '?').toUpperCase();
