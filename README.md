# YKS HTML — Editor & Preview

> Editor de HTML no navegador com preview em tempo real, templates e snippets — estética de terminal CRT **phosphor-purple**, zero dependências e sem servidor.

![HTML5](https://img.shields.io/badge/HTML5-semântico-orange) ![CSS3](https://img.shields.io/badge/CSS3-modular-blue) ![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-yellow) ![Dependências](https://img.shields.io/badge/dependências-zero-success) ![Deploy](https://img.shields.io/badge/deploy-GitHub%20Pages-lightgrey)

**🌐 Site online:** [https://yks777.github.io/yks-html-site/](https://yks777.github.io/yks-html-site/)

---

## Sumário

- [Sobre](#sobre)
- [Funcionalidades](#funcionalidades)
- [Como executar](#como-executar)
- [Como usar](#como-usar)
- [Templates incluídos](#templates-incluídos)
- [Atalhos de teclado](#atalhos-de-teclado)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Arquitetura](#arquitetura)
- [Stack](#stack)
- [Armazenamento local](#armazenamento-local)
- [Deploy (GitHub Pages)](#deploy-github-pages)
- [Personalização](#personalização)
- [Privacidade e segurança](#privacidade-e-segurança)
- [Limitações conhecidas](#limitações-conhecidas)

---

## Sobre

O **YKS-HTML** (`yks-html v1.0.0`) é um playground estático para criar, testar e exportar páginas HTML diretamente no navegador. Você digita ou cola código no painel **FONTE** e vê o resultado renderizado no painel **PREVIEW** em tempo real — sem instalar nada, sem criar conta e sem enviar código para um servidor.

Toda a interface remete a um terminal CRT escuro com fósforo roxo: scanlines, glow, prompt `$` piscando, fontes monoespaçadas (JetBrains Mono / IBM Plex Mono) e layout em split editor × preview.

Funciona com **trechos** (`<style>...</style><div>...</div>`) e com **documentos completos** (`<!DOCTYPE html>...`). Nos trechos, o editor injeta automaticamente um tema escuro/roxo para o conteúdo não ficar “nu” no preview.

---

## Funcionalidades

| Recurso | Descrição |
|---|---|
| **Editor de código** | Textarea com numeração de linhas, contador de linhas, rolagem sincronizada entre números e código, `Tab` = indentação (2 espaços) |
| **Preview ao vivo** | Renderização automática em `iframe` com debounce de **300 ms** — o preview atualiza logo após você parar de digitar |
| **Testar em nova aba** | Abre a página renderizada em uma nova guia (`window.open` + tema aplicado) |
| **Preview / Editor em tela cheia** | Alterna entre split, só preview (`[ Preview Full ]`) ou só editor (`[ Editor Full ]`) |
| **Save / Load** | Salva e carrega até **50 snippets nomeados** no `localStorage`, com exclusão individual `[x]` |
| **Autosave** | O conteúdo atual é salvo automaticamente a cada **5 segundos** (somente se houver código não vazio) e restaurado ao reabrir |
| **Templates** | 8 exemplos prontos para começar sem tela em branco — ver lista abaixo |
| **Copy** | Copia o código-fonte para a área de transferência (`Ctrl+S` salva; copiar usa `navigator.clipboard` com fallback) |
| **Download** | Baixa a página como `yks-html.html` (Blob `text/html`) — trechos ganham documento completo com tema |
| **Clear** | Limpa o editor com confirmação |
| **Feedback visual** | Barra de status (`$ ready`, `$ editing...`, `$ saved`...), toasts de confirmação e modais no estilo terminal |

---

## Como executar

Não há build, `npm install` nem servidor obrigatório. Basta abrir o arquivo principal:

```bash
# 1) Abrir direto no navegador (mais simples)
xdg-open index.html        # Linux
open index.html            # macOS

# 2) Ou servir localmente (recomendado para testar como em produção)
python3 -m http.server 8000
# depois acesse http://localhost:8000
```

> As fontes JetBrains Mono / IBM Plex Mono são carregadas do Google Fonts (`style.css:6`). Sem internet, o editor cai para `monospace`/`Fira Code` do sistema — tudo continua funcionando.

---

## Como usar

1. **Escreva** — digite ou cole HTML/CSS/JS no painel **[FONTE]** (à esquerda).
2. **Visualize** — o painel **[PREVIEW]** (à direita) renderiza automaticamente ~300 ms após a digitação.
3. **Ajuste a vista** — use **Testar sua página ↗** para uma nova aba, **[ Preview Full ]** ou **[ Editor Full ]** para focar em um painel. `Esc` volta ao split.
4. **Guarde / exporte** — **[Save]** (nomeie o snippet) para guardar no navegador, **[Load]** para reabrir, **[Download]** para baixar o `.html`, **[Copy]** para copiar, **[Templates]** para partir de um exemplo, **[Clear]** para zerar.

Em telas ≤ 900 px os painéis empilham (editor em cima, preview embaixo); veja Responsividade em `style.css:192-204`.

---

## Templates incluídos

Definidos em `templates.js` (`Templates.getAll()` / `Templates.get(i)`):

| # | Nome | O que demonstra |
|---|---|---|
| 1 | HTML5 Básico | Documento completo `<!DOCTYPE html>` mínimo |
| 2 | Flexbox Demo | Layout flex com `flex: 1/2/1` |
| 3 | CSS Grid | Grid com header / sidebar / main / footer |
| 4 | Formulário | Form de contato estilizado (nome, e-mail, mensagem) |
| 5 | Animação CSS | Keyframes `pulse`, `rotate` e `bounce` |
| 6 | Canvas JS | Partículas animadas em `<canvas>` com `requestAnimationFrame` |
| 7 | Tabela | Tabela com badges de status (ativo / pendente / inativo) |
| 8 | Cards | Grid responsivo de cards com hover |

> Ao abrir, o editor já vem pré-preenchido com uma página de apresentação do próprio YKS-HTML (dentro do `<textarea>` em `index.html:35-169`) — use **[Clear]** ou um template para começar do zero.

---

## Atalhos de teclado

| Atalho | Ação |
|---|---|
| `Ctrl`/`⌘` + `S` | Abrir modal de salvar snippet |
| `Ctrl`/`⌘` + `Enter` | Testar a página em nova aba |
| `Esc` | Fechar modais / sair do fullscreen |
| `Tab` | Inserir 2 espaços de indentação no editor |

Implementados em `app.js:41-49` e `editor.js:25-34`.

---

## Estrutura do projeto

```
yks-html-site/
├── index.html      # Página, layout split FONTE × PREVIEW, modais, toolbar
├── style.css       # Tema CRT phosphor-purple, layout, responsivo
├── shared.js       # YKS.wrapWithTheme() — envolve trechos em documento completo
├── templates.js    # Templates (8 exemplos)
├── storage.js      # Persistência em localStorage (autosave + snippets)
├── editor.js       # Módulo do editor (linhas, Tab, scroll sync)
├── preview.js      # Módulo do preview (iframe srcdoc + debounce 300ms)
├── app.js          # Controller: eventos, modais, download/copy, fullscreen
└── README.md       # Este arquivo
```

Carregamento (ordem importa, `index.html:237-242`): `shared.js` → `templates.js` → `storage.js` → `editor.js` → `preview.js` → `app.js`. Cada módulo é um IIFE que expõe um objeto global (`YKS`, `Templates`, `Storage`, `Editor`, `Preview`, `App`).

---

## Arquitetura

| Arquivo | Responsabilidade |
|---|---|
| `index.html` | Marca o DOM: `.terminal-window`, painéis `#fonte`/`#previewFrame`, toolbar (`#btnSave`, `#btnLoad`, `#btnTemplates`, `#btnDownload`, `#btnCopy`, `#btnClear`), botões de vista, 3 modais (templates/salve/carregue), `.toast`, `.scanlines` |
| `style.css` | Variáveis do tema (`:root`, `style.css:8-28`), split layout, modos `body.fullscreen-preview` / `body.fullscreen-editor`, modais, toast, scrollbar, breakpoints 900 px / 480 px, keyframe `blink` do cursor |
| `shared.js` | `YKS.wrapWithTheme(code)`: se já houver `<!DOCTYPE html>`/`<html>` usa direto; senão envolve em HTML5 completo com CSS base escuro/roxo (títulos, links, `code`, `table`, `input/button`...). `YKS.emptyTemplate()`: tela `$ aguardando HTML...` quando vazio |
| `templates.js` | Array de 8 templates `{ name, desc, code }`; API `getAll()`, `get(i)`, `getNames()`, `search(q)` |
| `storage.js` | Wrapper seguro de `localStorage` (JSON + try/catch): `autoSave`/`loadAutoSave`/`startAutoSave` (5 s), `saveSnippet`/`loadSnippets`/`loadSnippet`/`deleteSnippet`/`updateSnippet`/`getSnippetCount`, `formatDate()` relativo (agora / Xm / Xh / dd/mm/aa) |
| `editor.js` | `Editor.init/getCode/setCode/clear/focus/onChange/getLineCount/getCursorPos`; numeração de linhas, sync de scroll, `Tab` → 2 espaços, contador `N lines` |
| `preview.js` | `Preview.init/update/render/renderNow`; debounce de 300 ms (`DEBOUNCE_DELAY`) e `iframe.srcdoc = YKS.wrapWithTheme(code)` |
| `app.js` | Orquestrador: restaura autosave, liga toolbar/modais/atalhos, `openInNewTab()` (nova aba), `downloadHtml()` (Blob), `copyCode()` (Clipboard API + fallback), fullscreen, toasts e status no rodapé |

Fluxo de dados:

```
[FONTE textarea] --input--> Editor --onChange--> Preview.update (debounce 300ms)
                                                      └─> iframe.srcdoc (sandbox)
[Toolbar/Modais] --> App --> Editor/Storage/Templates
[Autosave 5s]    --> Storage --> localStorage (restaura no load)
```

---

## Stack

- **HTML5** semântico, **CSS3** (custom properties, flex/grid, media queries)
- **JavaScript vanilla** — nenhum framework, nenhum bundler
- **`iframe srcdoc`** para o preview isolado
- **`localStorage`** para persistência local
- **Google Fonts**: JetBrains Mono + IBM Plex Mono (`@import` em `style.css:6`)
- **Zero dependências** de runtime além das fontes

---

## Armazenamento local

Chaves usadas em `storage.js:7-9`:

| Chave | Conteúdo |
|---|---|
| `yks-html-autosave-v5` | `{ code, timestamp }` — rascunho atual (autosave a cada 5 s) |
| `yks-html-saves` | Array de snippets `{ id, name, code, created, updated }` — máx. **50** (os mais antigos são descartados ao salvar o 51º, `storage.js:68`) |

Observações:

- Limpar o cache/dados do site apaga snippets e autosave.
- O limite de gravação é o do `localStorage` do navegador (~5 MB por origem); erros são capturados e apenas exibidos no console (`storage.js:23-29`).

---

## Deploy (GitHub Pages)

Como é 100% estático, basta publicar a pasta:

1. Suba os arquivos (`index.html`, `*.css`, `*.js`) para um repositório Git.
2. Em **Settings → Pages**, escolha a branch e a pasta raiz `/`.
3. Acesse o site em [https://yks777.github.io/yks-html-site/](https://yks777.github.io/yks-html-site/).

Nenhum passo de build é necessário.

---

## Personalização

| Ajuste | Onde |
|---|---|
| Cores do tema (fundo, bordas, accent roxo, glow) | Variáveis `:root` em `style.css:8-28` (`--bg-canvas`, `--accent: #a855f7`, `--text-heading`...) |
| Delay do preview ao vivo | `DEBOUNCE_DELAY = 300` em `preview.js:7` |
| Intervalo do autosave | `AUTOSAVE_INTERVAL = 5000` em `storage.js:9` |
| Limite de snippets | `if (saves.length > 50)` em `storage.js:68` |
| CSS base dos trechos renderizados | `YKS.wrapWithTheme()` em `shared.js:16-55` |
| Novo template | Acrescente `{ name, desc, code }` ao array em `templates.js:6` |
| Conteúdo inicial do editor | Texto dentro do `<textarea id="fonte">` em `index.html:35-169` |

---

## Privacidade e segurança

- **Nada sai do navegador:** não há servidor, login, analytics nem chamadas de rede além do carregamento das fontes. Código e snippets vivem só no `localStorage` desta origem.
- **Preview isolado:** o `iframe` usa `sandbox="allow-scripts allow-modals allow-forms allow-popups"` (`index.html:179`) — **sem `allow-same-origin`**, então o código do preview não acessa o `localStorage`/DOM do editor.
- **Nomes de snippet escapados** com `escapeHtml()` antes de ir para o DOM (`app.js:208-212`), evitando injeção via nome.
- Ainda assim, **não cole código de terceiros** sem revisar: scripts rodam dentro do preview com as permissões acima.

---

## Limitações conhecidas

- Sem backend: snippets e autosave são **por navegador/origem** — não sincronizam entre dispositivos.
- Sem syntax highlighting, autocomplete, lint ou execução assistida — o editor é um `textarea` com numeração de linhas.
- Preview depende de debounce simples; páginas muito pesadas podem redesenhar de forma perceptível a cada pausa de digitação.
- Downloads e “nova aba” sempre geram o arquivo `yks-html.html` / documento com o tema aplicado aos trechos.
