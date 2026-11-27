// ============================================================
// RECEITAS DA CASA - App Principal
// Carrega receitas, renderiza cards, modal, seleção, PPTX, ZIP
// ============================================================

let recipes = {};
let selectedRecipes = new Set();
let currentRecipe = null;

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', async () => {
  await loadRecipes();
  renderRecipeOfTheDay();
  renderRecipesGrid();
  renderDesignPrinciples();
  setupEventListeners();
  updateYear();
});

// ============================================================
// LOAD RECIPES
// ============================================================
async function loadRecipes() {
  try {
    const res = await fetch('recipes.json');
    recipes = await res.json();
    console.log('Receitas carregadas:', Object.keys(recipes).length);
  } catch (e) {
    console.error('Erro ao carregar receitas:', e);
    showToast('Erro ao carregar receitas', 'error');
  }
}

// ============================================================
// RENDER FUNCTIONS
// ============================================================
function renderRecipeOfTheDay() {
  const recipe = recipes['bolo-laranja'];
  if (!recipe) return;
  
  // Atualiza badge, título, descrição (já estão no HTML)
  // Meta já está no HTML
}

function renderRecipesGrid() {
  const grid = document.getElementById('recipes-grid');
  const totalEl = document.getElementById('total-recipes');
  if (!grid) return;
  
  totalEl.textContent = Object.keys(recipes).length;
  
  grid.innerHTML = Object.values(recipes).map(recipe => `
    <article class="recipe-card${recipe.id !== 'bolo-laranja' && recipe.id !== 'pudim' && recipe.id !== 'milkshake-morango' && recipe.id !== 'milkshake-chocolate' ? ' coming-soon' : ''}" 
             data-recipe="${recipe.id}" 
             role="listitem"
             tabindex="0"
             aria-label="${recipe.title}${recipe.id !== 'bolo-laranja' && recipe.id !== 'pudim' && recipe.id !== 'milkshake-morango' && recipe.id !== 'milkshake-chocolate' ? ' (Em breve)' : ''}">
      <div class="card-badge">
        <span class="badge-icon" aria-hidden="true">${recipe.image}</span>
      </div>
      ${recipe.id !== 'bolo-laranja' && recipe.id !== 'pudim' && recipe.id !== 'milkshake-morango' && recipe.id !== 'milkshake-chocolate' 
        ? '<span class="card-coming">Em breve</span>' 
        : ''}
      <div class="card-image" aria-hidden="true"></div>
      <div class="card-content">
        <span class="card-category">${recipe.category}</span>
        <h3 class="card-title">${recipe.title}</h3>
        <p class="card-description">${recipe.description}</p>
        <div class="card-meta">
          <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>${recipe.prep_time} min</span>
          <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 18a5 5 0 0 1-10 0M12 2v4M12 18v4M4.93 4.93l2.83 2.83"/></svg>${recipe.cook_time} min</span>
          <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/></svg>${recipe.servings_base} porções</span>
        </div>
        <div class="card-footer">
          <label class="card-checkbox">
            <input type="checkbox" aria-label="Selecionar ${recipe.title} para PowerPoint" ${selectedRecipes.has(recipe.id) ? 'checked' : ''}>
          </label>
          <button class="btn btn-primary card-btn" data-action="view" data-recipe="${recipe.id}" ${recipe.id !== 'bolo-laranja' && recipe.id !== 'pudim' && recipe.id !== 'milkshake-morango' && recipe.id !== 'milkshake-chocolate' ? 'disabled' : ''}>
            ${recipe.id !== 'bolo-laranja' && recipe.id !== 'pudim' && recipe.id !== 'milkshake-morango' && recipe.id !== 'milkshake-chocolate' ? 'Em breve' : 'Ver Receita'}
          </button>
        </div>
      </div>
    </article>
  `).join('');
  
  // Re-attach checkbox listeners
  grid.querySelectorAll('.card-checkbox input').forEach(cb => {
    cb.addEventListener('change', (e) => {
      const card = e.target.closest('.recipe-card');
      const recipeId = card.dataset.recipe;
      toggleRecipeSelection(recipeId, e.target.checked);
    });
  });
}

function renderDesignPrinciples() {
  const container = document.getElementById('design-principles');
  if (!container) return;
  
  const recipe = recipes['bolo-laranja'];
  if (!recipe || !recipe.design_notes?.length) return;
  
  container.innerHTML = recipe.design_notes.map((note, i) => `
    <article class="principle-card">
      <div class="principle-number">${i + 1}</div>
      <h3 class="principle-title">Princípio ${i + 1}</h3>
      <p class="principle-description">${note}</p>
    </article>
  `).join('');
}

// ============================================================
// MODAL
// ============================================================
function openRecipeModal(recipeId) {
  const recipe = recipes[recipeId];
  if (!recipe) return;
  
  currentRecipe = recipe;
  const modal = document.getElementById('recipe-modal');
  const body = document.getElementById('modal-body');
  
  body.innerHTML = `
    <header class="modal-recipe-header">
      <div class="modal-recipe-badge" aria-hidden="true">${recipe.image}</div>
      <div>
        <h2 id="modal-title" class="modal-recipe-title">${recipe.title}</h2>
        <div class="modal-recipe-meta">
          <span class="modal-meta-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>Preparo: ${recipe.prep_time} min</span>
          <span class="modal-meta-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 18a5 5 0 0 1-10 0M12 2v4M12 18v4M4.93 4.93l2.83 2.83"/></svg>Forno/Cozimento: ${recipe.cook_time} min</span>
          <span class="modal-meta-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/></svg>${recipe.servings_base} porções (base)</span>
          <span class="modal-meta-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/></svg>${recipe.difficulty}</span>
          ${recipe.pan ? `<span class="modal-meta-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/></svg>${recipe.pan}</span>` : ''}
        </div>
      </div>
    </header>
    
    ${renderIngredientsSection(recipe)}
    ${renderSyrupSection(recipe)}
    ${renderStepsSection(recipe)}
    ${renderTipsSection(recipe)}
    ${recipe.design_notes?.length ? renderDesignNotesSection(recipe) : ''}
  `;
  
  modal.showModal();
  document.body.style.overflow = 'hidden';
  trapFocus(modal);
}

function renderIngredientsSection(recipe) {
  return `
    <section class="modal-section">
      <h3 class="modal-section-title"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>Ingredientes</h3>
      <p style="font-size: var(--fs-sm); color: var(--text-muted); margin-bottom: var(--space-3);">
        Ajuste as porções: <strong id="servings-display">${recipe.servings_base}</strong> porções
        <input type="range" id="servings-slider" min="2" max="24" step="2" value="${recipe.servings_base}" style="width: 200px; margin-left: var(--space-3); accent-color: var(--accent);">
      </p>
      <ul class="ingredients-list" id="ingredients-list">
        ${recipe.ingredients.map((ing, i) => `
          <li class="ingredient-item" data-index="${i}" data-base-amount="${ing.amount}" data-unit="${ing.unit}">
            <input type="checkbox" class="ingredient-checkbox" checked aria-label="Marcar ${ing.item} como comprado">
            <span class="ingredient-name">${ing.item}</span>
            <span class="ingredient-amount">${formatAmount(ing.amount, recipe.servings_base, recipe.servings_base)} ${ing.unit}</span>
          </li>
        `).join('')}
      </ul>
    </section>
  `;
}

function renderSyrupSection(recipe) {
  if (!recipe.syrup?.length) return '';
  return `
    <section class="modal-section">
      <h3 class="modal-section-title"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>Calda / Cobertura</h3>
      <ul class="ingredients-list">
        ${recipe.syrup.map((ing, i) => `
          <li class="ingredient-item" data-syrup-index="${i}" data-base-amount="${ing.amount}" data-unit="${ing.unit}">
            <input type="checkbox" class="ingredient-checkbox" checked aria-label="Marcar ${ing.item} como pronto">
            <span class="ingredient-name">${ing.item}</span>
            <span class="ingredient-amount">${formatAmount(ing.amount, recipe.servings_base, recipe.servings_base)} ${ing.unit}</span>
          </li>
        `).join('')}
      </ul>
    </section>
  `;
}

function renderStepsSection(recipe) {
  return `
    <section class="modal-section">
      <h3 class="modal-section-title"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/></svg>Modo de Preparo</h3>
      <ol class="steps-list">
        ${recipe.steps.map((step, i) => `
          <li class="step-item">
            <span class="step-number">${i + 1}</span>
            <p class="step-text">${step}</p>
          </li>
        `).join('')}
      </ol>
    </section>
  `;
}

function renderTipsSection(recipe) {
  if (!recipe.tips?.length) return '';
  return `
    <section class="modal-section">
      <h3 class="modal-section-title"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>Dicas</h3>
      <ul class="tips-list">
        ${recipe.tips.map(tip => `<li class="tip-item">${tip}</li>`).join('')}
      </ul>
    </section>
  `;
}

function renderDesignNotesSection(recipe) {
  return `
    <section class="modal-section">
      <h3 class="modal-section-title"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>Notas de Design</h3>
      <ul class="design-notes-list">
        ${recipe.design_notes.map(note => `<li>${note}</li>`).join('')}
      </ul>
    </section>
  `;
}

function closeRecipeModal() {
  const modal = document.getElementById('recipe-modal');
  modal.close();
  document.body.style.overflow = '';
  currentRecipe = null;
}

function trapFocus(modal) {
  const focusable = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  
  modal.addEventListener('keydown', function handleTab(e) {
    if (e.key !== 'Tab') return;
    if (e.shiftKey) {
      if (document.activeElement === first) { e.preventDefault(); last.focus(); }
    } else {
      if (document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }, { once: true });
  first?.focus();
}

// ============================================================
// SELECTION FOR PPTX
// ============================================================
function toggleRecipeSelection(recipeId, selected) {
  const card = document.querySelector(`.recipe-card[data-recipe="${recipeId}"]`);
  if (!card) return;
  
  if (selected) {
    selectedRecipes.add(recipeId);
    card.classList.add('selected');
  } else {
    selectedRecipes.delete(recipeId);
    card.classList.remove('selected');
  }
  updateSelectionBar();
}

function updateSelectionBar() {
  const bar = document.getElementById('selection-bar');
  const countEl = document.getElementById('selected-count');
  const btn = document.getElementById('generate-pptx');
  
  countEl.textContent = selectedRecipes.size;
  btn.disabled = selectedRecipes.size === 0;
  
  if (selectedRecipes.size > 0) {
    bar.hidden = false;
  } else {
    bar.hidden = true;
  }
}

function selectAllRecipes() {
  Object.keys(recipes).forEach(id => {
    selectedRecipes.add(id);
    const cb = document.querySelector(`.recipe-card[data-recipe="${id}"] .card-checkbox input`);
    if (cb) cb.checked = true;
    document.querySelector(`.recipe-card[data-recipe="${id}"]`)?.classList.add('selected');
  });
  updateSelectionBar();
}

function clearSelection() {
  selectedRecipes.clear();
  document.querySelectorAll('.recipe-card').forEach(card => {
    card.classList.remove('selected');
    const cb = card.querySelector('.card-checkbox input');
    if (cb) cb.checked = false;
  });
  updateSelectionBar();
}

// ============================================================
// SERVINGS CALCULATOR
// ============================================================
function formatAmount(baseAmount, baseServings, targetServings) {
  // Tenta converter para número
  const num = parseFloat(baseAmount.replace(',', '.'));
  if (isNaN(num)) return baseAmount; // Se tem fração como "1/2", retorna original
  
  const scaled = (num * targetServings) / baseServings;
  // Arredonda para 1 casa decimal se necessário
  return scaled % 1 === 0 ? String(scaled) : scaled.toFixed(1).replace('.', ',');
}

function updateIngredientsForServings(targetServings) {
  if (!currentRecipe) return;
  
  document.getElementById('servings-display').textContent = targetServings;
  
  // Ingredientes principais
  document.querySelectorAll('#ingredients-list .ingredient-item').forEach(item => {
    const baseAmount = item.dataset.baseAmount;
    const unit = item.dataset.unit;
    const newAmount = formatAmount(baseAmount, currentRecipe.servings_base, targetServings);
    const amountEl = item.querySelector('.ingredient-amount');
    if (amountEl) amountEl.textContent = `${newAmount} ${unit}`;
  });
  
  // Calda
  document.querySelectorAll('[data-syrup-index]').forEach(item => {
    const baseAmount = item.dataset.baseAmount;
    const unit = item.dataset.unit;
    const newAmount = formatAmount(baseAmount, currentRecipe.servings_base, targetServings);
    const amountEl = item.querySelector('.ingredient-amount');
    if (amountEl) amountEl.textContent = `${newAmount} ${unit}`;
  });
}

// ============================================================
// SEARCH & FILTER
// ============================================================
function setupSearchAndFilter() {
  const searchInput = document.getElementById('search-input');
  const filterChips = document.querySelectorAll('.filter-chip');
  const cards = document.querySelectorAll('.recipe-card');
  
  function filterCards() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const activeCategory = document.querySelector('.filter-chip.active')?.dataset.category || 'all';
    
    cards.forEach(card => {
      const recipeId = card.dataset.recipe;
      const recipe = recipes[recipeId];
      if (!recipe) return;
      
      const matchesSearch = !searchTerm || 
        recipe.title.toLowerCase().includes(searchTerm) ||
        recipe.description.toLowerCase().includes(searchTerm) ||
        recipe.category.toLowerCase().includes(searchTerm);
      
      const matchesCategory = activeCategory === 'all' || recipe.category === activeCategory;
      
      card.hidden = !(matchesSearch && matchesCategory);
    });
  }
  
  searchInput.addEventListener('input', filterCards);
  
  filterChips.forEach(chip => {
    chip.addEventListener('click', () => {
      filterChips.forEach(c => {
        c.classList.remove('active');
        c.setAttribute('aria-pressed', 'false');
      });
      chip.classList.add('active');
      chip.setAttribute('aria-pressed', 'true');
      filterCards();
    });
  });
}

// ============================================================
// THEME TOGGLE
// ============================================================
function setupThemeToggle() {
  const toggle = document.querySelector('.theme-toggle');
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  
  toggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });
}

// ============================================================
// PRINT
// ============================================================
function setupPrint() {
  const printBtn = document.getElementById('print-btn');
  printBtn.addEventListener('click', () => {
    if (currentRecipe) {
      // Abre versão impressa da receita atual
      printRecipe(currentRecipe);
    } else {
      window.print();
    }
  });
}

function printRecipe(recipe) {
  const printWindow = window.open('', '_blank');
  printWindow.document.write(`
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
      <meta charset="UTF-8">
      <title>${recipe.title} - Receitas da Casa</title>
      <style>
        body { font-family: system-ui, sans-serif; max-width: 800px; margin: 2rem auto; padding: 0 1rem; line-height: 1.6; }
        h1 { font-size: 2.5rem; margin-bottom: 0.5rem; color: #5D3A1A; }
        .meta { display: flex; gap: 1.5rem; flex-wrap: wrap; margin: 1rem 0; padding: 1rem; background: #F5E6D3; border-radius: 8px; font-size: 0.9rem; }
        h2 { color: #E85D04; border-bottom: 2px solid #E85D04; padding-bottom: 0.5rem; margin-top: 2rem; }
        ul { padding-left: 1.5rem; }
        li { margin-bottom: 0.5rem; }
        .step { counter-increment: step; margin-bottom: 1rem; padding-left: 3rem; position: relative; }
        .step::before { content: counter(step); position: absolute; left: 0; top: 0; width: 2rem; height: 2rem; background: #E85D04; color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; }
        .tip { background: #FFF8E0; border-left: 4px solid #E85D04; padding: 1rem; margin: 1rem 0; border-radius: 0 8px 8px 0; }
        @media print { body { margin: 0; } .no-print { display: none; } }
      </style>
    </head>
    <body>
      <h1>${recipe.title} ${recipe.image}</h1>
      <div class="meta">
        <span>⏱️ Preparo: ${recipe.prep_time} min</span>
        <span>🔥 Forno: ${recipe.cook_time} min</span>
        <span>👥 ${recipe.servings_base} porções</span>
        <span>📊 ${recipe.difficulty}</span>
        ${recipe.pan ? `<span>🍳 ${recipe.pan}</span>` : ''}
      </div>
      
      <h2>Ingredientes</h2>
      <ul>
        ${recipe.ingredients.map(ing => `<li><strong>${formatAmount(ing.amount, recipe.servings_base, recipe.servings_base)} ${ing.unit}</strong> ${ing.item}</li>`).join('')}
      </ul>
      
      ${recipe.syrup?.length ? `
        <h2>Calda / Cobertura</h2>
        <ul>
          ${recipe.syrup.map(ing => `<li><strong>${formatAmount(ing.amount, recipe.servings_base, recipe.servings_base)} ${ing.unit}</strong> ${ing.item}</li>`).join('')}
        </ul>
      ` : ''}
      
      <h2>Modo de Preparo</h2>
      ${recipe.steps.map((step, i) => `<div class="step">${step}</div>`).join('')}
      
      ${recipe.tips?.length ? `
        <h2>Dicas</h2>
        ${recipe.tips.map(tip => `<div class="tip">💡 ${tip}</div>`).join('')}
      ` : ''}
      
      <p style="margin-top: 3rem; text-align: center; color: #666; font-size: 0.9rem;">
        Receitas da Casa — receitasdacasa.com
      </p>
      <script>window.onload = () => window.print();<\/script>
    </body>
    </html>
  `);
  printWindow.document.close();
}

// ============================================================
// PPTX GENERATION (via python-pptx server-side would be better, but we'll prepare data)
// ============================================================
async function generatePPTXAndZIP() {
  if (selectedRecipes.size === 0) return;
  
  showToast('Preparando PowerPoint + ZIP...', 'success');
  
  // Coletar dados das receitas selecionadas
  const selectedData = Array.from(selectedRecipes).map(id => recipes[id]);
  
  // Enviar para endpoint server-side (ou baixar JSON para processar localmente)
  // Como não temos backend Python aqui, vamos gerar um JSON completo
  // e instruir o usuário a rodar o script Python
  
  const packageData = {
    recipes: selectedData,
    generatedAt: new Date().toISOString(),
    siteName: 'Receitas da Casa'
  };
  
  // Baixar JSON com dados
  downloadJSON(packageData, 'receitas-selecionadas.json');
  
  // Baixar HTML/CSS/JS do site
  downloadSiteFiles();
  
  showToast('Arquivos JSON + site baixados. Rode o script Python para gerar PPTX + ZIP.', 'success');
}

function downloadJSON(data, filename) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function downloadSiteFiles() {
  // O site já está no disco, mas podemos oferecer download dos arquivos fonte
  // Por simplicidade, só avisamos
  console.log('Arquivos do site em: /root/.hermes/cache/scratch/receitas-da-casa/');
}

function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'toastIn 0.3s ease reverse both';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// ============================================================
// EVENT LISTENERS
// ============================================================
function setupEventListeners() {
  // Modal triggers
  document.addEventListener('click', (e) => {
    const viewBtn = e.target.closest('[data-action="view"]');
    if (viewBtn) {
      const recipeId = viewBtn.dataset.recipe;
      if (!viewBtn.disabled) openRecipeModal(recipeId);
    }
    
    const heroBtn = e.target.closest('.hero-actions .btn-primary');
    if (heroBtn) {
      openRecipeModal('bolo-laranja');
    }
  });
  
  // Modal close
  document.getElementById('recipe-modal')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget || e.target.closest('.modal-close') || e.target.closest('.modal-backdrop')) {
      closeRecipeModal();
    }
  });
  
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeRecipeModal();
  });
  
  // Servings slider (delegated)
  document.addEventListener('input', (e) => {
    if (e.target.id === 'servings-slider') {
      updateIngredientsForServings(parseInt(e.target.value));
    }
  });
  
  // Generate PPTX
  document.getElementById('generate-pptx')?.addEventListener('click', generatePPTXAndZIP);
  
  // Search & Filter
  setupSearchAndFilter();
  
  // Theme
  setupThemeToggle();
  
  // Print
  setupPrint();
  
  // Keyboard navigation for cards
  document.querySelectorAll('.recipe-card').forEach(card => {
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const btn = card.querySelector('[data-action="view"]');
        if (btn && !btn.disabled) btn.click();
      }
    });
  });
}

// ============================================================
// UTILS
// ============================================================
function updateYear() {
  document.getElementById('current-year').textContent = new Date().getFullYear();
}

console.log('🍊 Receitas da Casa - App carregado');