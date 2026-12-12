/* ============================================
   YKS HTML — Storage Module (localStorage)
   Adaptado para site estático (sem chrome.storage)
   ============================================ */

const Storage = (() => {
  const AUTOSAVE_KEY = 'yks-html-autosave-v5';
  const SAVES_KEY = 'yks-html-saves';
  const AUTOSAVE_INTERVAL = 5000;

  let autoSaveTimer = null;
  let lastSavedCode = '';

  function get(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn('YKS HTML: localStorage cheio ou indisponível', e);
    }
  }

  function remove(key) {
    localStorage.removeItem(key);
  }

  async function autoSave(code) {
    if (code === lastSavedCode) return;
    set(AUTOSAVE_KEY, { code, timestamp: Date.now() });
    lastSavedCode = code;
  }

  async function loadAutoSave() {
    const data = get(AUTOSAVE_KEY);
    return data ? data.code : '';
  }

  function startAutoSave(getCodeFn) {
    stopAutoSave();
    autoSaveTimer = setInterval(() => {
      const code = getCodeFn();
      if (code && code.trim() !== '') autoSave(code);
    }, AUTOSAVE_INTERVAL);
  }

  function stopAutoSave() {
    if (autoSaveTimer) { clearInterval(autoSaveTimer); autoSaveTimer = null; }
  }

  async function saveSnippet(name, code) {
    const saves = get(SAVES_KEY) || [];
    const newSave = {
      id: Date.now().toString(36) + Math.random().toString(36).substr(2),
      name,
      code,
      created: Date.now(),
      updated: Date.now()
    };
    saves.unshift(newSave);
    if (saves.length > 50) saves.pop();
    set(SAVES_KEY, saves);
    return newSave;
  }

  async function loadSnippets() { return get(SAVES_KEY) || []; }

  async function loadSnippet(id) {
    const saves = get(SAVES_KEY) || [];
    return saves.find(s => s.id === id) || null;
  }

  async function deleteSnippet(id) {
    const saves = get(SAVES_KEY) || [];
    set(SAVES_KEY, saves.filter(s => s.id !== id));
  }

  async function updateSnippet(id, updates) {
    const saves = get(SAVES_KEY) || [];
    const idx = saves.findIndex(s => s.id === id);
    if (idx !== -1) {
      saves[idx] = { ...saves[idx], ...updates, updated: Date.now() };
      set(SAVES_KEY, saves);
      return saves[idx];
    }
    return null;
  }

  async function getSnippetCount() { return (get(SAVES_KEY) || []).length; }

  function formatDate(timestamp) {
    const date = new Date(timestamp);
    const diff = Date.now() - date;
    if (diff < 60000) return 'agora';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m atrás`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h atrás`;
    return date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: '2-digit' });
  }

  return { get, set, remove, autoSave, loadAutoSave, startAutoSave, stopAutoSave, saveSnippet, loadSnippets, loadSnippet, deleteSnippet, updateSnippet, getSnippetCount, formatDate };
})();
