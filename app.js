const fileInput = document.getElementById('fileInput');
const fileInfo = document.getElementById('fileInfo');
const dropzone = document.getElementById('dropzone');
const generateBtn = document.getElementById('generateBtn');
const resultContent = document.getElementById('resultContent');
const resultStatus = document.getElementById('resultStatus');
const downloadBtn = document.getElementById('downloadBtn');
let currentBrief = '';

function showFile(file) {
  if (!file) return;
  const allowed = /\.(png|jpe?g|webp|txt|json|zip)$/i.test(file.name);
  if (!allowed) { fileInfo.textContent = 'Unsupported file type. Choose an image, TXT, JSON or ZIP.'; return; }
  if (file.size > 25 * 1024 * 1024) { fileInfo.textContent = 'File is larger than 25 MB.'; return; }
  fileInfo.textContent = `✓ ${file.name} · ${(file.size / 1024 / 1024).toFixed(2)} MB`;
}
fileInput.addEventListener('change', e => showFile(e.target.files[0]));
['dragenter','dragover'].forEach(evt => dropzone.addEventListener(evt, e => { e.preventDefault(); dropzone.style.borderColor = '#9c7cff'; }));
['dragleave','drop'].forEach(evt => dropzone.addEventListener(evt, e => { e.preventDefault(); dropzone.style.borderColor = ''; }));
dropzone.addEventListener('drop', e => {
  const file = e.dataTransfer.files[0];
  if (file) {
    const transfer = new DataTransfer(); transfer.items.add(file); fileInput.files = transfer.files; showFile(file);
  }
});

generateBtn.addEventListener('click', () => {
  const hero = document.getElementById('heroName').value.trim() || 'Unspecified character';
  const style = document.getElementById('style').value;
  const platform = document.getElementById('platform').value;
  const prompt = document.getElementById('prompt').value.trim() || 'Create an original costume concept with a distinctive color palette, materials, silhouette and visual effects.';
  const file = fileInput.files[0];
  currentBrief = [
    'MOBILE LEGENDS-INSPIRED ORIGINAL SKIN CONCEPT',
    '============================================',
    `Character: ${hero}`,
    `Visual style: ${style}`,
    `Target: ${platform}`,
    `Reference file: ${file ? file.name : 'None'}`,
    '',
    'CREATIVE DIRECTION',
    prompt,
    '',
    'ART DIRECTION CHECKLIST',
    '- Original costume silhouette and materials',
    '- Distinctive color palette and surface details',
    '- Original visual effects and thematic motifs',
    '- Character-consistent design proportions',
    '',
    'IMPORTANT',
    'This is a design brief only. It does not convert, patch, or install game files.',
    'Use official tools and authorized workflows for any game-related implementation.'
  ].join('\n');

  resultContent.innerHTML = '';
  const art = document.createElement('div'); art.className = 'empty-art'; art.textContent = '✧';
  const wrap = document.createElement('div');
  const title = document.createElement('h3'); title.textContent = `${hero} — ${style}`;
  const pre = document.createElement('pre'); pre.textContent = currentBrief;
  wrap.append(title, pre); resultContent.append(art, wrap);
  resultStatus.textContent = 'Concept brief created';
  downloadBtn.disabled = false;
});

downloadBtn.addEventListener('click', () => {
  if (!currentBrief) return;
  const blob = new Blob([currentBrief], {type:'text/plain;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = 'skin-concept-brief.txt'; a.click();
  URL.revokeObjectURL(url);
});
