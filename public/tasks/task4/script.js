const DEFAULT_THEME = {
  color: '#0b1124',
  name: 'Default Navy',
};

const PALETTE = [
  { color: '#1e1b4b', name: 'Deep Indigo' },
  { color: '#0f766e', name: 'Ocean Teal' },
  { color: '#4c1d95', name: 'Royal Violet' },
  { color: '#1d4ed8', name: 'Electric Blue' },
  { color: '#831843', name: 'Crimson Rose' },
  { color: '#065f46', name: 'Emerald Forest' },
  { color: '#312e81', name: 'Midnight Cobalt' },
];

let currentIndex = -1;

const changeBtn = document.getElementById('changeColorBtn');
const resetBtn = document.getElementById('resetColorBtn');
const colorValueEl = document.getElementById('colorValue');
const colorSwatchEl = document.getElementById('colorSwatch');
const presetButtons = document.querySelectorAll('.preset-btn');

function applyBackgroundColor(color, name) {
  document.body.style.backgroundColor = color;
  colorSwatchEl.style.backgroundColor = color;
  colorValueEl.textContent = `${name} (${color.toUpperCase()})`;
}

changeBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % PALETTE.length;
  const next = PALETTE[currentIndex];
  applyBackgroundColor(next.color, next.name);
});

resetBtn.addEventListener('click', () => {
  currentIndex = -1;
  applyBackgroundColor(DEFAULT_THEME.color, DEFAULT_THEME.name);
});

presetButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const color = btn.getAttribute('data-color');
    const name = btn.getAttribute('data-name');
    applyBackgroundColor(color, name);
  });
});
