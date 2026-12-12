/* ============================================
   YKS HTML — Preview Module (iframe srcdoc)
   ============================================ */

const Preview = (() => {
  let iframe, debounceTimer = null;
  const DEBOUNCE_DELAY = 300;

  function init() { iframe = document.getElementById('previewFrame'); }

  function update(code) {
    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => render(code), DEBOUNCE_DELAY);
  }

  function render(code) {
    if (!iframe) return;
    iframe.srcdoc = YKS.wrapWithTheme(code);
  }

  function renderNow(code) {
    if (debounceTimer) clearTimeout(debounceTimer);
    render(code);
  }

  return { init, update, render, renderNow };
})();
