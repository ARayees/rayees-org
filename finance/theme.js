const themeRoot = document.documentElement;
const themeColor = document.querySelector('meta[name="theme-color"]');

function syncThemeControls() {
  const isLight = themeRoot.dataset.theme === 'light';
  document.querySelectorAll('[data-theme-toggle]').forEach(button => {
    button.setAttribute('aria-label', `Switch to ${isLight ? 'dark' : 'light'} mode`);
    button.setAttribute('title', `Switch to ${isLight ? 'dark' : 'light'} mode`);
  });
  themeColor?.setAttribute('content', isLight ? '#FFFFFF' : '#2F4559');
}

document.querySelectorAll('[data-theme-toggle]').forEach(button => {
  button.addEventListener('click', () => {
    const nextTheme = themeRoot.dataset.theme === 'light' ? 'dark' : 'light';
    themeRoot.dataset.theme = nextTheme;
    localStorage.setItem('r2-theme', nextTheme);
    syncThemeControls();
  });
});

syncThemeControls();

// Add each new learn topic, course module, tool, or game here to keep site-wide search complete.
const searchTopics = [
  ['Home', 'Navigation · Overview', './'],
  ['Learn', 'Navigation · Quiz & concepts', 'learn/'],
  ['College Student Course', 'FIN 101 · 10 modules', 'course/'],
  ['Games', 'Navigation · Interactive scenarios', 'games/'],
  ['Tools', 'Navigation · Calculators', 'tools/'],
  ['Knowledge quiz', 'Learn · Find topics to review', 'learn/#quiz'],
  ['Emergency fund', 'Learn · Foundation', 'learn/#emergency-fund'],
  ['Cash flow', 'Learn · Foundation', 'learn/#budget'],
  ['Net worth', 'Learn · Foundation', 'learn/#net-worth'],
  ['Saving vs. investing', 'Learn · Foundation', 'learn/#saving'],
  ['Credit utilization', 'Learn · Credit', 'learn/#credit-utilization'],
  ['APR', 'Learn · Credit', 'learn/#apr'],
  ['Compound growth', 'Learn · Investing', 'learn/#compound-growth'],
  ['Diversification', 'Learn · Investing', 'learn/#diversification'],
  ['Index funds', 'Learn · Investing', 'learn/#index-fund'],
  ['Inflation', 'Learn · Economy', 'learn/#inflation'],
  ['Roth IRA', 'Learn · Retirement', 'learn/#roth-ira'],
  ['401(k)', 'Learn · Retirement', 'learn/#401k'],
  ['529 plan', 'Learn · Planning', 'learn/#529-plan'],
  ['HSA', 'Learn · Workplace & health', 'learn/#hsa'],
  ['FSA', 'Learn · Workplace & health', 'learn/#fsa'],
  ['Module 1: Your Money Picture', 'FIN 101 · Course', 'course/#module-1'],
  ['Module 2: Paychecks and Banking', 'FIN 101 · Course', 'course/#module-2'],
  ['Module 3: Spending and Saving', 'FIN 101 · Course', 'course/#module-3'],
  ['Module 4: Credit Cards and Credit', 'FIN 101 · Course', 'course/#module-4'],
  ['Module 5: Debt and Student Loans', 'FIN 101 · Course', 'course/#module-5'],
  ['Module 6: Workplace Benefits', 'FIN 101 · Course', 'course/#module-6'],
  ['Module 7: Retirement Accounts', 'FIN 101 · Course', 'course/#module-7'],
  ['Module 8: Investing Basics', 'FIN 101 · Course', 'course/#module-8'],
  ['Module 9: Taxes and Paperwork', 'FIN 101 · Course', 'course/#module-9'],
  ['Module 10: Build Your First Money Plan', 'FIN 101 · Final Project', 'course/#module-10'],
  ['Decision lab', 'Game · Financial decisions', 'games/#decision-lab'],
  ['Build Your First Credit Card', 'Game · Statement, APR & utilization', 'games/#credit-card'],
  ['Money Life Simulator', 'Game · 6-month trade-offs', 'games/#life-sim'],
  ['Which Choice Costs More?', 'Game · Total cost comparison', 'games/#costs-more'],
  ['Compound growth calculator', 'Tool · Featured', 'tools/#growth'],
  ['Credit card payoff calculator', 'Tool · Featured', 'tools/#payoff'],
  ['Savings goal calculator', 'Tool · Featured', 'tools/#savings'],
  ['Emergency fund calculator', 'Tool · Saving', 'tools/#emergency'],
  ['Retirement runway', 'Tool · Retirement', 'tools/#retirement'],
  ['Debt-to-income', 'Tool · Cash flow', 'tools/#dti']
];

const financeRoot = document.querySelector('.top-logo')?.href || new URL('./', window.location.href).href;
const searchModal = document.createElement('div');
searchModal.className = 'site-search';
searchModal.setAttribute('aria-hidden', 'true');
searchModal.innerHTML = `
  <button class="search-backdrop" type="button" aria-label="Close search" data-close-search></button>
  <section class="search-panel" role="dialog" aria-modal="true" aria-label="Search financial topics">
    <div class="search-head">
      <label>
        <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.3"/><path d="m15.5 15.5 4.2 4.2"/></svg>
        <span class="search-input-wrap"><span class="search-completion" aria-hidden="true"></span><input type="search" placeholder="Search the site" autocomplete="off" aria-label="Search the site"></span>
      </label>
      <button class="search-close" type="button" aria-label="Close search" data-close-search><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    </div>
    <div class="search-results" aria-live="polite"></div>
  </section>`;
document.body.appendChild(searchModal);

const searchInput = searchModal.querySelector('input');
const searchResults = searchModal.querySelector('.search-results');
const searchPanel = searchModal.querySelector('.search-panel');
const searchCompletion = searchModal.querySelector('.search-completion');
let topSearchMatch = null;

function renderSearchResults(query = '') {
  const normalized = query.trim().toLowerCase();
  searchPanel.classList.toggle('has-query', normalized.length > 0);
  if (!normalized) {
    topSearchMatch = null;
    searchCompletion.textContent = '';
    searchResults.innerHTML = '';
    return;
  }
  const matches = searchTopics
    .filter(([title, category]) => `${title} ${category}`.toLowerCase().includes(normalized))
    .sort(([titleA, categoryA], [titleB, categoryB]) => {
      const score = (title, category) => title.toLowerCase().startsWith(normalized) ? 0 : category.toLowerCase().startsWith(normalized) ? 1 : title.toLowerCase().includes(normalized) ? 2 : 3;
      return score(titleA, categoryA) - score(titleB, categoryB) || titleA.localeCompare(titleB);
    });
  topSearchMatch = matches[0] || null;
  if (topSearchMatch && topSearchMatch[0].toLowerCase().startsWith(normalized) && normalized.length < topSearchMatch[0].length) {
    searchCompletion.innerHTML = `<span>${query}</span>${topSearchMatch[0].slice(query.length)}`;
  } else searchCompletion.textContent = '';
  searchResults.innerHTML = matches.length
    ? matches.slice(0, 6).map(([title, category, path], index) => `<a class="search-result${index === 0 ? ' likely' : ''}" href="${new URL(path, financeRoot).href}"><strong>${title}</strong><span>${index === 0 ? 'Likely · ' : ''}${category}</span></a>`).join('')
    : '<p class="search-empty">No matching topics.</p>';
}

function openSearch() {
  searchInput.value = '';
  renderSearchResults();
  searchModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  searchInput.focus({ preventScroll: true });
}

function closeSearch() {
  searchModal.setAttribute('aria-hidden', 'true');
  if (document.querySelector('#quiz-modal')?.getAttribute('aria-hidden') !== 'false') document.body.classList.remove('modal-open');
}

document.querySelectorAll('[data-open-search]').forEach(button => button.addEventListener('click', openSearch));
searchModal.querySelectorAll('[data-close-search]').forEach(button => button.addEventListener('click', closeSearch));
searchInput.addEventListener('input', () => renderSearchResults(searchInput.value));
searchInput.addEventListener('keydown', event => {
  const canComplete = topSearchMatch && topSearchMatch[0].toLowerCase().startsWith(searchInput.value.trim().toLowerCase()) && searchInput.value.trim().length < topSearchMatch[0].length;
  if ((event.key === 'Tab' || event.key === 'ArrowRight') && canComplete) {
    event.preventDefault();
    searchInput.value = topSearchMatch[0];
    renderSearchResults(searchInput.value);
  } else if (event.key === 'Enter' && topSearchMatch) {
    event.preventDefault();
    window.location.href = new URL(topSearchMatch[2], financeRoot).href;
  } else if (event.key === 'ArrowDown') {
    event.preventDefault();
    searchResults.querySelector('a')?.focus();
  }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && searchModal.getAttribute('aria-hidden') === 'false') closeSearch();
});
