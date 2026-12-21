/* FIN 101: Personal Finance for College Students
   Independent educational course — no account required; progress and final
   project worksheet are saved locally in the browser via localStorage. */
'use strict';

(function initCourse() {
  const PROGRESS_KEY = 'fin101-completed-modules';
  const PLAN_KEY = 'fin101-money-plan';

  const MODULES = [
    {
      id: 'module-1',
      num: '01',
      title: 'Your Money Picture',
      summary: 'Income, expenses, cash flow, and setting practical goals.',
      overview: 'Before choosing accounts or investments, it helps to see what is actually coming in and going out. Your money picture is simply a clear snapshot of your current cash flow and short-term goals—not a judgment of how well you are doing.',
      terms: [
        ['Cash flow', 'Money coming in (paychecks, stipends, family support, refunds) minus money going out over a set period like a month.'],
        ['Fixed vs. variable expenses', 'Fixed expenses stay mostly the same each month (rent, phone plan). Variable expenses change with habits (groceries, eating out, textbooks).'],
        ['Net worth', 'What you own (cash, savings, investments) minus what you owe (student loans, credit cards). It is often negative in college, which is common.']
      ],
      points: [
        'Start by listing one typical month of real income and real spending—bank statements are usually more accurate than guesses.',
        'Separate needs you cannot easily skip (housing, basic food, required transportation) from flexible choices.',
        'Pick one short-term goal (for example, saving $500 before next semester) rather than trying to overhaul everything at once.'
      ],
      practice: {
        q: 'You earn $1,400 this month from a part-time job and spend $1,150 total. What is your monthly cash flow?',
        options: ['+$250', '-$250', '$2,550', '$1,150'],
        correct: '+$250',
        explanation: 'Cash flow is income minus expenses ($1,400 − $1,150 = +$250). A positive number gives you room to save or pay down balances.'
      },
      links: [
        ['Learn: Cash-flow planning', '../learn/#budget'],
        ['Learn: Net worth', '../learn/#net-worth'],
        ['Game: Decision Lab', '../games/']
      ]
    },
    {
      id: 'module-2',
      num: '02',
      title: 'Paychecks and Banking',
      summary: 'Gross vs. take-home pay, bank accounts, direct deposit, and fees.',
      overview: 'Many students are surprised when their first paycheck is smaller than their hourly rate multiplied by hours worked. Understanding how deductions work—and how to avoid avoidable bank fees—prevents easy surprises.',
      terms: [
        ['Gross pay vs. net (take-home) pay', 'Gross pay is what you earn before deductions. Net pay is what actually lands in your bank account after taxes and any benefit deductions.'],
        ['Checking vs. savings account', 'Checking is for everyday bills and debit spending. Savings is for money you want to keep separate and earn interest on.'],
        ['Direct deposit', 'Sending your paycheck electronically straight into your bank account on payday—usually faster and safer than paper checks.']
      ],
      points: [
        'Always plan your budget around take-home (net) pay, never gross pay.',
        'When comparing student checking or savings accounts, check for monthly maintenance fees, minimum balance rules, and overdraft policies.',
        'Keeping spending money and savings in separate accounts reduces the chance of accidentally spending money you set aside.'
      ],
      practice: {
        q: 'Which number should you use when building a monthly spending plan?',
        options: ['Net (take-home) pay', 'Gross pay before taxes', 'Your highest overtime week', 'Your credit card limit'],
        correct: 'Net (take-home) pay',
        explanation: 'Net pay is the money that actually arrives in your account and can be spent or saved.'
      },
      links: [
        ['Learn: Saving vs. investing', '../learn/#saving'],
        ['Tool: Savings Goal Calculator', '../tools/#savings']
      ]
    },
    {
      id: 'module-3',
      num: '03',
      title: 'Spending and Saving',
      summary: 'Building a flexible spending plan and starting emergency savings.',
      overview: 'A spending plan does not have to be strict or guilt-heavy. Its real job is making sure essentials are covered first, surprises do not automatically go on a credit card, and you still have a realistic amount for life.',
      terms: [
        ['Emergency fund', 'Cash set aside in an accessible savings account for unexpected costs like a car repair, urgent travel, or missed work shifts.'],
        ['Irregular expenses', 'Costs that do not happen every month (annual subscriptions, textbooks, car registration) but are predictable over a year.'],
        ['Automation', 'Setting up an automatic transfer on payday so saving happens before leftover money gets spent.']
      ],
      points: [
        'A common long-term guideline is 3–6 months of essential expenses, but as a student even $500 to $1,000 is a meaningful first milestone.',
        'Budgeting zero dollars for fun usually backfires. Build in a realistic flexible amount you can actually stick to.',
        'No single budgeting split works for everyone—adjust percentages to fit your housing, income stability, and tuition costs.'
      ],
      practice: {
        q: 'Where is an emergency fund generally kept?',
        options: ['An accessible savings account', 'A single company stock', 'A long-term retirement account', 'Left unassigned in checking'],
        correct: 'An accessible savings account',
        explanation: 'Emergency cash needs to be safe and quickly available without market drops or early-withdrawal penalties.'
      },
      links: [
        ['Learn: Emergency fund', '../learn/#emergency-fund'],
        ['Tool: Savings Goal / Emergency Fund', '../tools/#savings']
      ]
    },
    {
      id: 'module-4',
      num: '04',
      title: 'Credit Cards and Credit',
      summary: 'Statements, APR, payments, utilization, and credit reports.',
      overview: 'A credit card lets you borrow short-term money for purchases. Used carefully—paying the full statement balance on time—it can build credit history without costing interest. Carrying a balance, however, gets expensive quickly.',
      terms: [
        ['Statement balance vs. minimum payment', 'Paying the full statement balance by the due date generally avoids purchase interest. Paying only the minimum keeps the account current but leaves interest accruing on the rest.'],
        ['APR (Annual Percentage Rate)', 'The yearly interest rate charged when you carry a balance past the due date (monthly interest is roughly APR ÷ 12).'],
        ['Credit utilization', 'Your reported card balance divided by your credit limit. Lower utilization generally supports credit scores; many people aim below 30%, and lower is often better.']
      ],
      points: [
        'Your payment history and whether you pay on time matter heavily for credit reports and scores.',
        'You can review your credit reports for free at AnnualCreditReport.com to check for errors or unfamiliar accounts.',
        'Whether a credit card is right for you depends on your habits and ability to pay statements in full—there is no single card that fits everyone.'
      ],
      practice: {
        q: 'You have a $300 balance on a credit card with a $1,000 limit. What is your credit utilization?',
        options: ['30%', '3%', '70%', '100%'],
        correct: '30%',
        explanation: 'Credit utilization is balance divided by limit: $300 ÷ $1,000 = 0.30, or 30%.'
      },
      links: [
        ['Learn: Credit utilization', '../learn/#credit-utilization'],
        ['Learn: APR', '../learn/#apr'],
        ['Tool: Credit Card Payoff Calculator', '../tools/#payoff']
      ]
    },
    {
      id: 'module-5',
      num: '05',
      title: 'Debt and Student Loans',
      summary: 'Loan basics, repayment, and prioritizing payments.',
      overview: 'Not all debt works the same way. Understanding interest rates, federal vs. private student loans, and grace periods helps you compare options before borrowing and build a calmer repayment plan after graduation.',
      terms: [
        ['Principal vs. interest', 'Principal is the amount you originally borrowed. Interest is the cost of borrowing that principal over time.'],
        ['Subsidized vs. unsubsidized federal loans', 'Subsidized loans generally do not accrue interest while you are in school at least half-time; unsubsidized loans typically begin accruing interest right away.'],
        ['Debt-to-income (DTI)', 'Total required monthly debt payments divided by gross monthly income—a common gauge of how heavy monthly payments feel.']
      ],
      points: [
        'Check federal loan terms and current repayment options on StudentAid.gov, since rules and programs can change.',
        'High-interest debt (such as credit cards above 20% APR) usually costs much more per dollar than lower-rate student loans.',
        'Two common payoff strategies are paying extra toward the highest interest rate first (avalanche) or the smallest balance first (snowball)—both work if you stay consistent.'
      ],
      practice: {
        q: 'What is the main difference between principal and interest on a student loan?',
        options: [
          'Principal is the amount borrowed; interest is the cost of borrowing it',
          'Interest is always forgiven at graduation',
          'Principal only applies to credit cards',
          'They mean the same thing'
        ],
        correct: 'Principal is the amount borrowed; interest is the cost of borrowing it',
        explanation: 'Every payment reduces interest accrued and/or the principal balance you originally borrowed.'
      },
      links: [
        ['Tool: Credit Card Payoff Calculator', '../tools/#payoff'],
        ['Tool: Debt-to-Income Calculator', '../tools/#dti']
      ]
    },
    {
      id: 'module-6',
      num: '06',
      title: 'Workplace Benefits',
      summary: '401(k) plans, employer matches, HSA, and FSA.',
      overview: 'Your first full-time job offer often includes benefits worth thousands of dollars beyond base salary. Knowing what a 401(k) match, HSA, and FSA do makes open enrollment much less confusing.',
      terms: [
        ['401(k) and employer match', 'A workplace retirement plan. Some employers contribute extra money ("match") when you contribute a percentage of your own paycheck.'],
        ['HSA (Health Savings Account)', 'A tax-advantaged health savings account available only with qualifying high-deductible health plans. Unused funds generally roll over year to year.'],
        ['FSA (Flexible Spending Account)', 'An employer-offered account for eligible yearly health or dependent-care expenses. Most FSAs follow a “use it or lose it” plan-year deadline with limited exceptions.']
      ],
      points: [
        'Read your employer’s vesting schedule—it tells you when employer matching contributions fully become yours.',
        'Confirm whether your health plan is officially marked HSA-eligible before comparing an HSA and FSA.',
        'Check current IRS annual contribution limits before enrolling, as limits adjust over time.'
      ],
      practice: {
        q: 'Which workplace health account typically rolls over unused money year after year and stays with you if you change jobs?',
        options: ['HSA (Health Savings Account)', 'Health Care FSA', 'Dependent Care FSA', 'Short-term debit card'],
        correct: 'HSA (Health Savings Account)',
        explanation: 'An HSA stays with you across employers and rolls over annually. Most FSAs have plan-year deadlines with limited carryover or grace rules.'
      },
      links: [
        ['Learn: 401(k)', '../learn/#401k'],
        ['Learn: HSA', '../learn/#hsa'],
        ['Learn: FSA', '../learn/#fsa']
      ]
    },
    {
      id: 'module-7',
      num: '07',
      title: 'Retirement Accounts',
      summary: 'Roth and traditional IRAs, eligibility, and basic trade-offs.',
      overview: 'Even saving small amounts early gives compounding decades to work. An Individual Retirement Account (IRA) is a tax-advantaged container you open yourself—distinct from what investments you choose inside it.',
      terms: [
        ['Roth IRA', 'Funded with after-tax money; qualified withdrawals in retirement are generally federally tax-free. Requires eligible earned income and falls under IRS income/contribution limits.'],
        ['Traditional IRA', 'Contributions may be tax-deductible depending on income and workplace plan coverage; withdrawals in retirement are generally taxed as ordinary income.'],
        ['Container vs. investment', 'Opening an IRA only creates the account. You still have to choose investments inside it, or the money may sit in cash.']
      ],
      points: [
        'The choice between Roth and traditional largely comes down to whether you expect your tax rate to be higher now or in retirement.',
        'As a student, you generally need earned income (from a job or self-employment) to contribute to an IRA.',
        'Always verify current-year IRS contribution limits and income phase-outs before contributing.'
      ],
      practice: {
        q: 'After transferring money into a new Roth IRA, what important step is still left?',
        options: [
          'Choosing investments inside the account',
          'Paying a monthly credit card minimum',
          'Waiting for an employer match',
          'Closing your checking account'
        ],
        correct: 'Choosing investments inside the account',
        explanation: 'An IRA is only a tax-advantaged container—money stays in cash/settlement funds until you pick investments.'
      },
      links: [
        ['Learn: Roth IRA', '../learn/#roth-ira'],
        ['Tool: Retirement Runway', '../tools/#retirement']
      ]
    },
    {
      id: 'module-8',
      num: '08',
      title: 'Investing Basics',
      summary: 'Risk, diversification, index funds, and time horizon.',
      overview: 'Investing means accepting short-term ups and downs in exchange for potential long-term growth. Matching risk to your timeline—and watching annual fees—matters far more than trying to guess daily market moves.',
      terms: [
        ['Time horizon', 'How long until you expect to need the money. Short-term money (1–3 years) generally favors safety; long-term money (10+ years) has more time to ride out drops.'],
        ['Diversification', 'Spreading investments across many companies, sectors, or asset types so one bad outcome does not dominate your result.'],
        ['Index fund & expense ratio', 'An index fund tracks a market index (like hundreds of companies at once). Its expense ratio is the annual percentage fee charged by the fund.']
      ],
      points: [
        'Diversification reduces reliance on one company, though a broad market fund can still drop when the overall market falls.',
        'Even small annual fee differences compound over decades—comparing expense ratios is one of the few things investors can directly control.',
        'Past returns do not guarantee future results; illustrative growth rates in calculators are assumptions, not promises.'
      ],
      practice: {
        q: 'Why can two similar index funds produce different balances after 20 years?',
        options: ['Differences in annual fees (expense ratios)', 'The color of the brokerage app', 'How often you check the price', 'Your checking account number'],
        correct: 'Differences in annual fees (expense ratios)',
        explanation: 'Fees are deducted every year on a growing balance, so higher expense ratios compound against your returns over time.'
      },
      links: [
        ['Learn: Compound growth', '../learn/#compound-growth'],
        ['Learn: Diversification', '../learn/#diversification'],
        ['Learn: Index fund', '../learn/#index-fund'],
        ['Tool: Compound Growth Calculator', '../tools/#growth']
      ]
    },
    {
      id: 'module-9',
      num: '09',
      title: 'Taxes and Financial Paperwork',
      summary: 'Basic tax documents and where to find reliable help.',
      overview: 'Tax season feels intimidating mostly because of unfamiliar form numbers. Once you recognize the common forms students receive, organizing your paperwork becomes a straightforward annual checklist.',
      terms: [
        ['Form W-2', 'Sent by employers showing your wages earned and taxes withheld during the calendar year.'],
        ['Form 1099-NEC / 1099-INT', 'Common forms for freelance/contract income (1099-NEC) or bank interest (1099-INT).'],
        ['Form 1098-T', 'Sent by eligible colleges/universities summarizing qualified tuition and related education expenses.']
      ],
      points: [
        'Keep a simple folder (digital or paper) for each tax year so forms are not scattered across emails in April.',
        'Primary official sources include IRS.gov (check Free File eligibility and VITA free tax-prep programs), StudentAid.gov, and ConsumerFinance.gov.',
        'Tax situations vary—especially with scholarships, part-time work across states, or self-employment—so check official guidance or a qualified tax preparer if unsure.'
      ],
      practice: {
        q: 'Which form does an employer typically send showing wages and taxes withheld for the year?',
        options: ['Form W-2', 'Form 1098-T', 'A credit report', 'A debit statement'],
        correct: 'Form W-2',
        explanation: 'Employers issue Form W-2 each winter to report your annual wages and taxes withheld.'
      },
      links: [
        ['Learn: Inflation', '../learn/#inflation'],
        ['Learn: 529 plan', '../learn/#529-plan']
      ]
    },
    {
      id: 'module-10',
      num: '10',
      title: 'Build Your First Money Plan',
      summary: 'Final project: combine course ideas into a realistic next-step plan.',
      overview: 'A useful money plan is short, honest, and easy to revisit once a semester. Fill out the worksheet below using rough numbers to generate your own personal next-step summary—saved only in this browser, with a print option.',
      terms: [
        ['Next concrete action', 'One specific step you can finish this week (for example, opening a separate savings account or setting up autopay for a card statement).'],
        ['Review rhythm', 'Checking your plan once a month or at the start of each term keeps numbers realistic as classes, jobs, and rent change.']
      ],
      points: [
        'Focus on progress over perfection—your first plan only needs to cover the next 3 to 6 months.',
        'Remember this worksheet is for personal education and organization, not personalized financial advice.'
      ],
      isFinalProject: true,
      links: [
        ['Game: Decision Lab', '../games/'],
        ['Tools: All Calculators', '../tools/'],
        ['Learn: Topic Quiz', '../learn/#quiz']
      ]
    }
  ];

  function loadCompleted() {
    try {
      const raw = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '[]');
      return new Set(Array.isArray(raw) ? raw : []);
    } catch { return new Set(); }
  }
  function saveCompleted(set) {
    try { localStorage.setItem(PROGRESS_KEY, JSON.stringify([...set])); } catch {}
  }
  function loadPlan() {
    try { return JSON.parse(localStorage.getItem(PLAN_KEY) || '{}'); } catch { return {}; }
  }
  function savePlan(obj) {
    try { localStorage.setItem(PLAN_KEY, JSON.stringify(obj)); } catch {}
  }

  let completed = loadCompleted();
  let activeId = MODULES[0].id;
  if (window.location.hash) {
    const h = window.location.hash.slice(1);
    if (MODULES.some(m => m.id === h)) activeId = h;
  }

  const syllabusNav = document.querySelector('#syllabus-nav');
  const stage = document.querySelector('#course-module-stage');
  const countEl = document.querySelector('#course-progress-count');
  const barEl = document.querySelector('#course-progress-bar');
  const fillEl = document.querySelector('#course-progress-fill');
  const continueBtn = document.querySelector('#course-continue-btn');
  const resetBtn = document.querySelector('#course-reset-progress');

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function updateProgressUI() {
    const done = MODULES.filter(m => completed.has(m.id)).length;
    const total = MODULES.length;
    const pct = Math.round((done / total) * 100);
    if (countEl) countEl.textContent = `${done} / ${total} modules`;
    if (barEl) barEl.setAttribute('aria-valuenow', String(done));
    if (fillEl) fillEl.style.width = `${pct}%`;

    const nextUndone = MODULES.find(m => !completed.has(m.id)) || MODULES[0];
    if (continueBtn) {
      continueBtn.textContent = done === total
        ? 'Review Module 10 Plan →'
        : done === 0
          ? 'Start Module 1 →'
          : `Continue: Module ${Number(nextUndone.num)} →`;
      continueBtn.href = `#${done === total ? 'module-10' : nextUndone.id}`;
    }
  }

  function renderSyllabus() {
    if (!syllabusNav) return;
    syllabusNav.innerHTML = MODULES.map(m => {
      const isDone = completed.has(m.id);
      const isActive = m.id === activeId;
      return `<button type="button" class="syllabus-item${isActive ? ' active' : ''}${isDone ? ' done' : ''}" data-mod="${m.id}"${isActive ? ' aria-current="true"' : ''}>
        <span class="syllabus-num">${m.num}</span>
        <span class="syllabus-title">${escapeHtml(m.title)}</span>
        <span class="syllabus-check" aria-label="${isDone ? 'Completed' : 'Not completed'}">${isDone ? '✓' : ''}</span>
      </button>`;
    }).join('');
    syllabusNav.querySelectorAll('[data-mod]').forEach(btn => {
      btn.addEventListener('click', () => selectModule(btn.dataset.mod, true));
    });
  }

  function fmtMoney(n) {
    const v = Math.round(Number(n) || 0);
    return (v < 0 ? '-$' : '$') + Math.abs(v).toLocaleString('en-US');
  }

  function renderFinalProjectHTML() {
    const p = loadPlan();
    return `
      <div class="final-project-box" id="final-project">
        <h3>Final Project Worksheet · Build Your First Money Plan</h3>
        <p class="fp-intro">Use rough monthly estimates. Everything stays privately in this browser—nothing is sent to a server.</p>
        <div class="fp-grid">
          <label>Monthly take-home income ($)<input type="number" min="0" step="25" data-fp="income" value="${escapeHtml(p.income ?? '1400')}"></label>
          <label>Essential monthly expenses ($)<input type="number" min="0" step="25" data-fp="essentials" value="${escapeHtml(p.essentials ?? '950')}"></label>
          <label>Flexible spending budget ($)<input type="number" min="0" step="25" data-fp="flexible" value="${escapeHtml(p.flexible ?? '200')}"></label>
          <label>Monthly savings / debt goal ($)<input type="number" min="0" step="25" data-fp="saving" value="${escapeHtml(p.saving ?? '250')}"></label>
          <label>Emergency fund target ($)<input type="number" min="0" step="50" data-fp="efTarget" value="${escapeHtml(p.efTarget ?? '1000')}"></label>
          <label>Current emergency savings ($)<input type="number" min="0" step="50" data-fp="efCurrent" value="${escapeHtml(p.efCurrent ?? '250')}"></label>
          <label class="fp-wide">Top credit or debt priority<input type="text" data-fp="debtPriority" placeholder="e.g., Pay statement balance in full on time" value="${escapeHtml(p.debtPriority ?? '')}"></label>
          <label class="fp-wide">One concrete next step this week<input type="text" data-fp="nextStep" placeholder="e.g., Set up a $50 automatic transfer after payday" value="${escapeHtml(p.nextStep ?? '')}"></label>
        </div>
        <div class="fp-summary" id="fp-summary"></div>
        <div class="fp-actions">
          <button type="button" class="course-cta" id="fp-print">Print / Save PDF</button>
          <button type="button" class="course-reset-btn" id="fp-clear">Clear worksheet</button>
        </div>
      </div>`;
  }

  function updateFinalProjectSummary() {
    const box = stage?.querySelector('#final-project');
    const out = stage?.querySelector('#fp-summary');
    if (!box || !out) return;
    const data = {};
    box.querySelectorAll('[data-fp]').forEach(el => { data[el.dataset.fp] = el.value; });
    savePlan(data);

    const inc = parseFloat(data.income) || 0;
    const ess = parseFloat(data.essentials) || 0;
    const flex = parseFloat(data.flexible) || 0;
    const sav = parseFloat(data.saving) || 0;
    const efT = parseFloat(data.efTarget) || 0;
    const efC = parseFloat(data.efCurrent) || 0;
    const left = inc - (ess + flex + sav);
    const efGap = Math.max(0, efT - efC);
    const efMonths = sav > 0 && efGap > 0 ? Math.ceil(efGap / sav) : 0;

    out.innerHTML = `
      <h4>Your Snapshot Plan</h4>
      <div class="fp-summary-rows">
        <div><span>Planned monthly outflows</span><strong>${fmtMoney(ess + flex + sav)} of ${fmtMoney(inc)}</strong></div>
        <div><span>Unassigned / remaining each month</span><strong>${fmtMoney(left)}</strong></div>
        <div><span>Emergency fund gap</span><strong>${efGap === 0 ? 'Target reached' : `${fmtMoney(efGap)} remaining${efMonths ? ` (~${efMonths} mo at ${fmtMoney(sav)}/mo)` : ''}`}</strong></div>
        <div><span>Credit / debt priority</span><strong>${escapeHtml(data.debtPriority || 'Not set yet')}</strong></div>
        <div><span>Next step this week</span><strong>${escapeHtml(data.nextStep || 'Not set yet')}</strong></div>
      </div>`;
  }

  function renderModule() {
    const idx = MODULES.findIndex(m => m.id === activeId);
    const mod = MODULES[idx] || MODULES[0];
    const next = MODULES[idx + 1];
    const isDone = completed.has(mod.id);

    const termsHtml = mod.terms.map(([t, d]) =>
      `<div class="mod-term"><strong>${escapeHtml(t)}</strong><span>${escapeHtml(d)}</span></div>`
    ).join('');

    const pointsHtml = mod.points.map(pt => `<li>${escapeHtml(pt)}</li>`).join('');

    const practiceHtml = mod.practice ? `
      <div class="mod-practice" id="mod-practice">
        <h3>Quick practice check</h3>
        <p class="mod-practice-q">${escapeHtml(mod.practice.q)}</p>
        <div class="mod-practice-options">
          ${mod.practice.options.map(opt => `<button type="button" class="mod-practice-btn" data-opt="${escapeHtml(opt)}">${escapeHtml(opt)}</button>`).join('')}
        </div>
        <p class="mod-practice-feedback" id="mod-practice-feedback" aria-live="polite"></p>
      </div>` : '';

    const linksHtml = mod.links.map(([label, href]) => `<a href="${href}">${escapeHtml(label)} →</a>`).join('');

    stage.innerHTML = `
      <div class="mod-head">
        <div class="mod-kicker-row">
          <span class="mod-kicker">Module ${mod.num} of ${MODULES.length}</span>
          <button type="button" class="mod-complete-toggle${isDone ? ' is-done' : ''}" id="mod-toggle-complete">${isDone ? '✓ Completed' : 'Mark module complete'}</button>
        </div>
        <h2>${escapeHtml(mod.title)}</h2>
        <p class="mod-summary">${escapeHtml(mod.summary)}</p>
      </div>
      <section class="mod-section"><h3>Overview</h3><p>${escapeHtml(mod.overview)}</p></section>
      <section class="mod-section"><h3>Key terms</h3><div class="mod-terms">${termsHtml}</div></section>
      <section class="mod-section"><h3>What to keep in mind</h3><ul>${pointsHtml}</ul></section>
      ${practiceHtml}
      ${mod.isFinalProject ? renderFinalProjectHTML() : ''}
      <div class="mod-links">
        ${linksHtml}
        ${next ? `<button type="button" class="mod-next" id="mod-next-btn">Next: ${escapeHtml(next.title)} →</button>` : ''}
      </div>
    `;

    stage.querySelector('#mod-toggle-complete')?.addEventListener('click', () => {
      if (completed.has(mod.id)) completed.delete(mod.id);
      else completed.add(mod.id);
      saveCompleted(completed);
      updateProgressUI();
      renderSyllabus();
      renderModule();
    });

    stage.querySelector('#mod-next-btn')?.addEventListener('click', () => {
      if (!completed.has(mod.id)) {
        completed.add(mod.id);
        saveCompleted(completed);
        updateProgressUI();
      }
      selectModule(next.id, true);
    });

    if (mod.practice) {
      const fb = stage.querySelector('#mod-practice-feedback');
      stage.querySelectorAll('.mod-practice-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          stage.querySelectorAll('.mod-practice-btn').forEach(b => { b.disabled = true; });
          const isRight = btn.dataset.opt === mod.practice.correct;
          btn.classList.add(isRight ? 'correct' : 'incorrect');
          if (!isRight) {
            [...stage.querySelectorAll('.mod-practice-btn')].find(b => b.dataset.opt === mod.practice.correct)?.classList.add('correct');
          }
          if (fb) fb.textContent = (isRight ? 'Right — ' : 'Close — ') + mod.practice.explanation;
        });
      });
    }

    if (mod.isFinalProject) {
      stage.querySelectorAll('[data-fp]').forEach(el => el.addEventListener('input', updateFinalProjectSummary));
      stage.querySelector('#fp-print')?.addEventListener('click', () => window.print());
      stage.querySelector('#fp-clear')?.addEventListener('click', () => {
        try { localStorage.removeItem(PLAN_KEY); } catch {}
        renderModule();
      });
      updateFinalProjectSummary();
    }
  }

  function selectModule(id, shouldScroll) {
    if (!MODULES.some(m => m.id === id)) return;
    activeId = id;
    if (window.location.hash !== '#' + id) history.pushState(null, '', '#' + id);
    renderSyllabus();
    renderModule();
    if (shouldScroll) stage?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  window.addEventListener('hashchange', () => {
    const h = window.location.hash.slice(1);
    if (MODULES.some(m => m.id === h) && h !== activeId) selectModule(h, false);
  });

  continueBtn?.addEventListener('click', e => {
    e.preventDefault();
    const target = continueBtn.getAttribute('href')?.slice(1) || 'module-1';
    selectModule(target, true);
  });

  resetBtn?.addEventListener('click', () => {
    completed = new Set();
    saveCompleted(completed);
    updateProgressUI();
    renderSyllabus();
    renderModule();
  });

  updateProgressUI();
  renderSyllabus();
  renderModule();
})();
