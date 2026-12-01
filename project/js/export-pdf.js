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
