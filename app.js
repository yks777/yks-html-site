/* ============================================
   YKS HTML — Main Controller (Site Estático)
   Sem chrome.* — usa localStorage + iframe srcdoc
   ============================================ */

const App = (() => {
  async function init() {
    Editor.init();
    Preview.init();
    await loadSavedCode();
    setupEventListeners();
    setupModals();
    Storage.startAutoSave(() => Editor.getCode());
    // Preview inicial
    Preview.renderNow(Editor.getCode());
    Editor.focus();
    updateStatus('ready');
  }

  async function loadSavedCode() {
    const autoSaved = await Storage.loadAutoSave();
    if (autoSaved) Editor.setCode(autoSaved);
  }

  function setupEventListeners() {
    document.getElementById('btnSave').addEventListener('click', openSaveModal);
    document.getElementById('btnLoad').addEventListener('click', openLoadModal);
    document.getElementById('btnTemplates').addEventListener('click', openTemplatesModal);
    document.getElementById('btnClear').addEventListener('click', clearEditor);
    document.getElementById('btnDownload').addEventListener('click', downloadHtml);
    document.getElementById('btnCopy').addEventListener('click', copyCode);
    document.getElementById('btnTestar').addEventListener('click', openInNewTab);
    document.getElementById('btnFullscreen').addEventListener('click', toggleFullscreenPreview);
    document.getElementById('btnFullscreenEditor').addEventListener('click', toggleFullscreenEditor);

    Editor.onChange((code) => {
      Preview.update(code);
      updateStatus('editing...');
    });

    // Atalhos: Ctrl+S salva, Ctrl+Enter abre em nova aba, Esc sai do fullscreen
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') { e.preventDefault(); openSaveModal(); }
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); openInNewTab(); }
      if (e.key === 'Escape') {
        document.body.classList.remove('fullscreen-preview', 'fullscreen-editor');
        syncFullscreenButtons();
      }
    });
  }

  function updateStatus(msg) {
    const el = document.getElementById('footerStatus');
    if (el) el.textContent = '$ ' + msg;
  }

  function toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  function openInNewTab() {
    const code = Editor.getCode();
    const win = window.open('', '_blank');
    if (!win) { toast('⚠ popup bloqueado pelo navegador'); return; }
    win.document.open();
    win.document.write(YKS.wrapWithTheme(code));
    win.document.close();
    updateStatus('opened in new tab');
  }

  function downloadHtml() {
    const code = Editor.getCode();
    const full = YKS.wrapWithTheme(code);
    const blob = new Blob([full], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'yks-html.html'; a.click();
    URL.revokeObjectURL(url);
    toast('✓ download iniciado');
    updateStatus('downloaded');
  }

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(Editor.getCode());
      toast('✓ código copiado');
    } catch {
      // fallback
      const ta = document.getElementById('fonte');
      ta.select(); document.execCommand('copy');
      toast('✓ código copiado');
    }
  }

  function toggleFullscreenPreview() {
    const isFs = document.body.classList.toggle('fullscreen-preview');
    document.body.classList.remove('fullscreen-editor');
    syncFullscreenButtons();
    updateStatus(isFs ? 'preview fullscreen' : 'ready');
  }

  function toggleFullscreenEditor() {
    const isFs = document.body.classList.toggle('fullscreen-editor');
    document.body.classList.remove('fullscreen-preview');
    syncFullscreenButtons();
    updateStatus(isFs ? 'editor fullscreen' : 'ready');
    if (isFs) Editor.focus();
  }

  function syncFullscreenButtons() {
    document.getElementById('btnFullscreen').classList.toggle('active', document.body.classList.contains('fullscreen-preview'));
    document.getElementById('btnFullscreenEditor').classList.toggle('active', document.body.classList.contains('fullscreen-editor'));
  }

  function setupModals() {
    document.getElementById('closeTemplates').addEventListener('click', closeTemplatesModal);
    document.getElementById('closeSave').addEventListener('click', closeSaveModal);
    document.getElementById('closeLoad').addEventListener('click', closeLoadModal);
    document.getElementById('confirmSave').addEventListener('click', confirmSave);
    document.getElementById('cancelSave').addEventListener('click', closeSaveModal);
    document.getElementById('saveNameInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') confirmSave(); });

    document.querySelectorAll('.modal-overlay').forEach(overlay => {
      overlay.addEventListener('click', (e) => { if (e.target === overlay) overlay.classList.remove('active'); });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') document.querySelectorAll('.modal-overlay').forEach(o => o.classList.remove('active'));
    });
  }

  function openTemplatesModal() {
    const modal = document.getElementById('templatesModal');
    const list = document.getElementById('templatesList');
    const templates = Templates.getAll();
    list.innerHTML = templates.map((t, i) => `
      <div class="template-item" data-index="${i}">
        <div class="template-name">[${i + 1}] ${t.name}</div>
        <div class="template-desc">${t.desc}</div>
      </div>`).join('');
    list.querySelectorAll('.template-item').forEach(item => {
      item.addEventListener('click', () => {
        const template = Templates.get(parseInt(item.dataset.index));
        if (template) { Editor.setCode(template.code); closeTemplatesModal(); toast('✓ template aplicado'); }
      });
    });
    modal.classList.add('active');
  }
  function closeTemplatesModal() { document.getElementById('templatesModal').classList.remove('active'); }

  function openSaveModal() {
    const modal = document.getElementById('saveModal');
    const input = document.getElementById('saveNameInput');
    input.value = ''; modal.classList.add('active'); input.focus();
  }
  function closeSaveModal() { document.getElementById('saveModal').classList.remove('active'); }

  async function confirmSave() {
    const input = document.getElementById('saveNameInput');
    const name = input.value.trim();
    if (!name) { input.style.borderColor = '#ef4444'; setTimeout(() => input.style.borderColor = '', 1000); return; }
    await Storage.saveSnippet(name, Editor.getCode());
    closeSaveModal(); toast('✓ snippet salvo'); updateStatus('saved');
  }

  async function openLoadModal() {
    const modal = document.getElementById('loadModal');
    const list = document.getElementById('loadList');
    const snippets = await Storage.loadSnippets();
    if (snippets.length === 0) {
      list.innerHTML = '<div class="empty-state">$ nenhum snippet salvo</div>';
    } else {
      list.innerHTML = snippets.map(s => `
        <div class="snippet-item" data-id="${s.id}">
          <div class="snippet-info">
            <div class="snippet-name">${escapeHtml(s.name)}</div>
            <div class="snippet-date">${Storage.formatDate(s.created)}</div>
          </div>
          <button class="snippet-delete" data-id="${s.id}">[x]</button>
        </div>`).join('');
      list.querySelectorAll('.snippet-item').forEach(item => {
        item.addEventListener('click', async (e) => {
          if (e.target.classList.contains('snippet-delete')) return;
          const snippet = await Storage.loadSnippet(item.dataset.id);
          if (snippet) { Editor.setCode(snippet.code); closeLoadModal(); toast('✓ snippet carregado'); }
        });
      });
      list.querySelectorAll('.snippet-delete').forEach(btn => {
        btn.addEventListener('click', async (e) => {
          e.stopPropagation();
          await Storage.deleteSnippet(btn.dataset.id);
          openLoadModal();
        });
      });
    }
    modal.classList.add('active');
  }
  function closeLoadModal() { document.getElementById('loadModal').classList.remove('active'); }

  function clearEditor() {
    if (Editor.getCode().trim() === '') return;
    if (confirm('Limpar todo o conteúdo do editor?')) { Editor.clear(); toast('editor limpo'); }
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  return { init };
})();

document.addEventListener('DOMContentLoaded', App.init);
