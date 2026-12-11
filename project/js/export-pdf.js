// Use the browser's native text shaping and pagination, including Arabic on iOS.
async function sxExportPDF(button, filename) {
  const sheet = document.getElementById('contractSheet');
  if (!sheet || button.disabled) return;
  const label = button.textContent;
  button.disabled = true;
  button.textContent = 'جارٍ تجهيز الصفحات…';
  try {
    await document.fonts.ready;
    await Promise.all(Array.from(sheet.querySelectorAll('img')).map(img => img.decode()));
    const previousTitle = document.title;
    document.title = filename.replace(/\.pdf$/i, '').replace(/[\\/:*?"<>|]/g, '-');
    window.addEventListener('afterprint', () => { document.title = previousTitle; }, { once: true });
    window.print();
  } catch (error) {
    console.error('PDF export failed', error);
    alert('تعذر تجهيز الاتفاقية للطباعة. أعد المحاولة بعد اكتمال تحميل الصفحة.');
  } finally {
    button.disabled = false;
    button.textContent = label;
  }
}

// Keep blocks marked to fit one page (the consultant financial appendix) on a single A4 page:
// measured at the A4 layout (210mm wide, 15mm side margins); scaled down only when taller than a page.
function sxFitSinglePageBlocks() {
  const blocks = Array.from(document.querySelectorAll('.consultant-appendix, [data-fit-page]'));
  const root = document.documentElement;
  const probe = document.createElement('div');
  probe.style.cssText = 'position:absolute;visibility:hidden;height:267mm';  // A4 height minus 15mm top and bottom margins
  document.body.appendChild(probe);
  const maxHeight = probe.getBoundingClientRect().height - 40;
  probe.remove();
  const hadMeasure = root.classList.contains('sx-measure');
  root.classList.add('sx-measure');
  blocks.forEach(block => {
    block.style.zoom = '';
    const height = block.getBoundingClientRect().height;
    if (height > maxHeight) block.style.zoom = String(Math.floor((maxHeight / height) * 1000) / 1000);
  });
  // Keep each clause together with its items when it is at most half a page; longer clauses flow across pages.
  const pageHeight = maxHeight + 40;
  document.querySelectorAll('.consultant-section, .doc-body > .doc-section, .cooperation-sheet .doc-section').forEach(section => {
    section.classList.toggle('sx-keep-together', section.getBoundingClientRect().height <= pageHeight * 0.5);
  });
  if (!hadMeasure) root.classList.remove('sx-measure');
}
window.addEventListener('load', sxFitSinglePageBlocks);
window.addEventListener('beforeprint', sxFitSinglePageBlocks);
if (document.fonts) document.fonts.ready.then(sxFitSinglePageBlocks);
