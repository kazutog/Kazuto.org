const tagInput = document.getElementById('tag-input');
const stealthToggle = document.getElementById('stealth-toggle');
const previewText = document.getElementById('preview-text');
const modeBadge = document.getElementById('mode-badge');
const activePage = document.getElementById('active-page-text');
const presetButtons = document.querySelectorAll('.seg-btn');
const statusBox = document.getElementById('status-box');
const canvas = document.getElementById('export-canvas');

function chromeText() {
  return stealthToggle.checked ? '• • • • • •' : (tagInput.value.trim() || 'KAZUTO').toUpperCase();
}

function updatePreview() {
  const inputType = stealthToggle.checked ? 'password' : 'text';
  if (tagInput.type !== inputType) tagInput.type = inputType;
  previewText.textContent = chromeText();
  modeBadge.textContent = stealthToggle.checked ? 'STEALTH ON' : 'PUBLIC MODE';
  statusBox.textContent = '';
}

function downloadWidgetPNG() {
  try {
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Canvas unavailable');
    const { width, height } = canvas;
    const text = chromeText();

    context.fillStyle = '#0a0a0a';
    context.fillRect(0, 0, width, height);
    context.strokeStyle = 'rgba(255, 255, 255, 0.28)';
    context.lineWidth = 6;
    context.strokeRect(16, 16, width - 32, height - 32);
    context.textAlign = 'center';
    context.fillStyle = '#fff';
    context.font = '32px sans-serif';
    context.fillText('★  ★  ★  ★  ★', width / 2, 115);

    const gradient = context.createLinearGradient(0, 210, 0, 295);
    gradient.addColorStop(0, '#fff');
    gradient.addColorStop(0.5, '#8a8a8a');
    gradient.addColorStop(1, '#fff');
    context.fillStyle = gradient;
    context.font = '900 92px sans-serif';
    context.fillText(text, width / 2, 285, width - 110);

    context.fillStyle = '#aaa';
    context.font = 'italic 24px sans-serif';
    context.fillText('“Build in silence. Shine in chrome.”', width / 2, 415);

    const publicName = text.replace(/[^A-Z0-9]+/g, '_').replace(/^_+|_+$/g, '') || 'KazutoStudio';
    const name = stealthToggle.checked ? 'KazutoStudio_Stealth' : publicName;
    const link = document.createElement('a');
    link.download = `${name}_Widget.png`;
    link.href = canvas.toDataURL('image/png');
    document.body.append(link);
    link.click();
    link.remove();
    statusBox.textContent = 'Widget PNG ready. Check your browser’s downloads.';
  } catch {
    statusBox.textContent = 'Couldn’t create the PNG in this browser.';
  }
}

tagInput.addEventListener('input', updatePreview);
stealthToggle.addEventListener('change', updatePreview);
document.getElementById('save-widget').addEventListener('click', downloadWidgetPNG);
presetButtons.forEach((button) => {
  button.addEventListener('click', () => {
    presetButtons.forEach((preset) => preset.setAttribute('aria-pressed', String(preset === button)));
    activePage.textContent = `Active Page: ${button.textContent.trim()}`;
  });
});
window.addEventListener('pageshow', updatePreview);
updatePreview();
