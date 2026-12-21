/* Games Hub Switcher + 3 Additional Interactive Finance Games
   1. Build Your First Credit Card (#credit-card)
   2. Money Life Simulator (#life-sim)
   3. Which Choice Costs More? (#costs-more)
   All scenarios, profiles, cards, and numbers are fictional/illustrative. */
'use strict';

(function initExtraGames() {
  const fmtMoney = n => {
    const v = Math.round(Number(n) || 0);
    return (v < 0 ? '-$' : '$') + Math.abs(v).toLocaleString('en-US');
  };
  const fmtMoney2 = n => {
    const v = Number(n) || 0;
    return (v < 0 ? '-$' : '$') + Math.abs(v).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  /* ---------------- Hub tab switching ---------------- */
  const tabs = [...document.querySelectorAll('.game-hub-tab')];
  const panels = {
    'decision-lab': document.querySelector('#panel-decision-lab'),
    'credit-card': document.querySelector('#panel-credit-card'),
    'life-sim': document.querySelector('#panel-life-sim'),
    'costs-more': document.querySelector('#panel-costs-more')
  };

  function activateGame(key, pushHash) {
    if (!panels[key]) key = 'decision-lab';
    tabs.forEach(t => {
      const active = t.dataset.game === key;
      t.setAttribute('aria-selected', String(active));
      t.tabIndex = active ? 0 : -1;
    });
    Object.entries(panels).forEach(([k, el]) => {
      if (el) el.classList.toggle('hidden', k !== key);
    });
    if (pushHash && window.location.hash !== '#' + key) {
      history.pushState(null, '', '#' + key);
    }
  }

  tabs.forEach(t => t.addEventListener('click', () => activateGame(t.dataset.game, true)));
  window.addEventListener('hashchange', () => {
    const h = window.location.hash.slice(1);
    if (panels[h]) activateGame(h, false);
  });
  const initHash = window.location.hash.slice(1);
  activateGame(panels[initHash] ? initHash : 'decision-lab', false);

  /* =====================================================================
     GAME 1: Build Your First Credit Card
     ===================================================================== */
  const ccRoot = document.querySelector('#cc-game-root');
  if (ccRoot) {
    const CARDS = [
      { id: 'starter', name: 'Clear Starter (Fictional)', style: 'cc-face-slate', limit: 1000, apr: 24.99, note: 'Lower starting limit, simple no-annual-fee structure.' },
      { id: 'campus', name: 'Campus Everyday (Fictional)', style: 'cc-face-sage', limit: 1500, apr: 22.99, note: 'Mid-size limit for groceries, transit, and school supplies.' },
      { id: 'flexible', name: 'Everyday Plus (Fictional)', style: 'cc-face-plum', limit: 2000, apr: 26.99, note: 'Higher limit, but carries a higher APR if a balance stays unpaid.' }
    ];
    const ITEMS = [
      { id: 'groceries', label: 'Monthly groceries', cat: 'Essential', price: 240 },
      { id: 'transit', label: 'Bus / transit pass', cat: 'Essential', price: 65 },
      { id: 'phone', label: 'Phone bill', cat: 'Essential', price: 45 },
      { id: 'textbook', label: 'Used textbooks', cat: 'School', price: 140 },
      { id: 'coffee', label: 'Coffee & takeout', cat: 'Flexible', price: 95 },
      { id: 'concert', label: 'Concert ticket', cat: 'Flexible', price: 110 },
      { id: 'shoes', label: 'New running shoes', cat: 'Flexible', price: 120 },
      { id: 'repair', label: 'Bike / tire repair', cat: 'Unexpected', price: 185 }
    ];

    let step = 1;
    let selectedCard = CARDS[0];
    let cart = new Set(['groceries', 'transit', 'phone']);
    let chosenPayMode = 'full';

    function calcPayoffMonths(balance, apr, monthlyPay) {
      if (balance <= 0) return { months: 0, interest: 0 };
      const r = apr / 100 / 12;
      if (monthlyPay <= balance * r) return { months: Infinity, interest: Infinity };
      let b = balance, m = 0, totInt = 0;
      while (b > 0.01 && m < 360) {
        const interest = b * r;
        totInt += interest;
        const pay = Math.min(monthlyPay, b + interest);
        b = b + interest - pay;
        m += 1;
      }
      return { months: m, interest: totInt };
    }

    function renderCC() {
      const balance = ITEMS.filter(i => cart.has(i.id)).reduce((s, i) => s + i.price, 0);
      const util = Math.min(100, selectedCard.limit > 0 ? (balance / selectedCard.limit) * 100 : 0);
      const rawUtil = selectedCard.limit > 0 ? (balance / selectedCard.limit) * 100 : 0;
      const minPay = balance <= 0 ? 0 : Math.min(balance, Math.max(25, Math.round(balance * 0.03)));
      const halfPay = balance <= 0 ? 0 : Math.round(balance / 2);

      const stepBar = `<div class="eg-step-bar">
        ${['1. Pick card', '2. Make purchases', '3. Statement & pay'].map((label, idx) =>
          `<span class="eg-step-pill${step === idx + 1 ? ' active' : step > idx + 1 ? ' done' : ''}">${label}</span>`
        ).join('')}
      </div>`;

      if (step === 1) {
        ccRoot.innerHTML = stepBar + `
          <p class="eg-note">All cards below are fictional educational examples—no real credit offer or application.</p>
          <div class="cc-designs">
            ${CARDS.map(c => `
              <button type="button" class="cc-card-choice${selectedCard.id === c.id ? ' selected' : ''}" data-cc-card="${c.id}">
                <div class="cc-face ${c.style}">
                  <div class="cc-face-top"><span>${esc(c.name.split(' (')[0])}</span><span>DEMO</span></div>
                  <div class="cc-face-chip" aria-hidden="true"></div>
                  <div class="cc-face-num">•••• •••• •••• 4012</div>
                </div>
                <div class="cc-meta">
                  <strong>${esc(c.name)}</strong>
                  <span>Limit: ${fmtMoney(c.limit)} · APR: ${c.apr.toFixed(2)}%</span>
                  <span>${esc(c.note)}</span>
                </div>
              </button>
            `).join('')}
          </div>
          <div class="eg-actions">
            <button type="button" class="eg-btn" id="cc-to-shop">Continue to purchases →</button>
          </div>`;
        ccRoot.querySelectorAll('[data-cc-card]').forEach(btn => {
          btn.addEventListener('click', () => {
            selectedCard = CARDS.find(c => c.id === btn.dataset.ccCard) || CARDS[0];
            renderCC();
          });
        });
        ccRoot.querySelector('#cc-to-shop')?.addEventListener('click', () => { step = 2; renderCC(); });
        return;
      }

      if (step === 2) {
        const utilClass = rawUtil >= 30 ? 'high' : rawUtil >= 10 ? 'warn' : '';
        ccRoot.innerHTML = stepBar + `
          <div class="cc-shop-layout">
            <div>
              <p style="margin:0 0 12px;color:var(--muted);">Toggle items to put on your <strong>${esc(selectedCard.name)}</strong> this month and watch how <strong>credit utilization</strong> responds.</p>
              <div class="cc-items-grid">
                ${ITEMS.map(it => {
                  const added = cart.has(it.id);
                  return `<button type="button" class="cc-item-btn${added ? ' added' : ''}" data-cc-item="${it.id}">
                    <span><strong>${esc(it.label)}</strong><small>${esc(it.cat)}${added ? ' · On card' : ''}</small></span>
                    <span class="cc-item-price">${fmtMoney(it.price)}</span>
                  </button>`;
                }).join('')}
              </div>
            </div>
            <div class="cc-summary-box">
              <span class="page-kicker" style="margin:0;">Live utilization meter</span>
              <strong style="font:400 2.2rem Georgia,serif;color:var(--gold);display:block;margin-top:4px;">${rawUtil.toFixed(1)}%</strong>
              <div class="cc-util-track"><span class="${utilClass}" style="width:${util}%"></span></div>
              <p style="margin:0;font-size:.86rem;color:var(--muted);line-height:1.45;">
                ${rawUtil === 0 ? 'No charges yet (0% utilization).' : rawUtil < 10 ? 'Under 10% — low utilization.' : rawUtil < 30 ? 'Under 30% — common guideline range, though lower is often better.' : '30% or higher — high utilization can weigh on a credit score until paid down.'}
              </p>
              <div class="cc-stat-rows">
                <div><span>Current balance</span><strong>${fmtMoney(balance)}</strong></div>
                <div><span>Credit limit</span><strong>${fmtMoney(selectedCard.limit)}</strong></div>
                <div><span>Available credit</span><strong>${fmtMoney(selectedCard.limit - balance)}</strong></div>
                <div><span>Card APR</span><strong>${selectedCard.apr.toFixed(2)}%</strong></div>
              </div>
            </div>
          </div>
          <div class="eg-actions">
            <button type="button" class="eg-btn eg-btn-secondary" id="cc-back-1">← Change card</button>
            <button type="button" class="eg-btn" id="cc-to-stmt">Review statement →</button>
          </div>`;
        ccRoot.querySelectorAll('[data-cc-item]').forEach(btn => {
          btn.addEventListener('click', () => {
            const id = btn.dataset.ccItem;
            if (cart.has(id)) cart.delete(id);
            else cart.add(id);
            renderCC();
          });
        });
        ccRoot.querySelector('#cc-back-1')?.addEventListener('click', () => { step = 1; renderCC(); });
        ccRoot.querySelector('#cc-to-stmt')?.addEventListener('click', () => { step = 3; renderCC(); });
        return;
      }

      // Step 3: Statement & payment decision
      const payAmount = chosenPayMode === 'full' ? balance : chosenPayMode === 'half' ? halfPay : minPay;
      const remaining = Math.max(0, balance - payAmount);
      const nextMonthInterest = remaining * (selectedCard.apr / 100 / 12);
      const payoff = chosenPayMode === 'min' && balance > 0 ? calcPayoffMonths(balance, selectedCard.apr, minPay) : null;

      ccRoot.innerHTML = stepBar + `
        <div class="cc-summary-box">
          <span class="page-kicker" style="margin:0;">Monthly statement (illustrative)</span>
          <div class="cc-stat-rows" style="margin-top:10px;">
            <div><span>Card</span><strong>${esc(selectedCard.name)}</strong></div>
            <div><span>Statement balance</span><strong>${fmtMoney(balance)}</strong></div>
            <div><span>Minimum payment due</span><strong>${fmtMoney(minPay)}</strong></div>
            <div><span>Statement utilization</span><strong>${rawUtil.toFixed(1)}% (${fmtMoney(balance)} / ${fmtMoney(selectedCard.limit)})</strong></div>
            <div><span>Purchase APR</span><strong>${selectedCard.apr.toFixed(2)}%</strong></div>
          </div>
        </div>

        <h3 style="margin:24px 0 8px;font:400 1.4rem Georgia,serif;">How much will you pay on the due date?</h3>
        <div class="cc-pay-grid">
          <button type="button" class="cc-pay-btn${chosenPayMode === 'min' ? ' active' : ''}" data-cc-pay="min">
            <span>Minimum payment</span>
            <strong>${fmtMoney(minPay)}</strong>
          </button>
          <button type="button" class="cc-pay-btn${chosenPayMode === 'half' ? ' active' : ''}" data-cc-pay="half">
            <span>Half of statement</span>
            <strong>${fmtMoney(halfPay)}</strong>
          </button>
          <button type="button" class="cc-pay-btn${chosenPayMode === 'full' ? ' active' : ''}" data-cc-pay="full">
            <span>Statement balance in full</span>
            <strong>${fmtMoney(balance)}</strong>
          </button>
        </div>

        <div class="cc-outcome-card">
          <h3>${chosenPayMode === 'full' ? 'No purchase interest charged' : `Estimated next-month interest: ${fmtMoney2(nextMonthInterest)}`}</h3>
          <p>${
            balance === 0
              ? 'With a $0 statement balance, there is nothing owed and $0 interest.'
              : chosenPayMode === 'full'
                ? `Paying the full ${fmtMoney(balance)} statement balance by the due date keeps your balance at $0 and generally avoids purchase interest entirely.`
                : chosenPayMode === 'half'
                  ? `You still carry ${fmtMoney(remaining)} past the due date. At ${selectedCard.apr.toFixed(2)}% APR, roughly ${fmtMoney2(nextMonthInterest)} of interest accrues in one month (${fmtMoney(remaining)} × ${selectedCard.apr.toFixed(2)}% ÷ 12).`
                  : `Paying only the ${fmtMoney(minPay)} minimum keeps the account in good standing, but leaves ${fmtMoney(remaining)} accruing interest (~${fmtMoney2(nextMonthInterest)} next month).${payoff && isFinite(payoff.months) ? ` At a fixed ${fmtMoney(minPay)}/month with no new charges, it would take roughly ${payoff.months} months and cost about ${fmtMoney(payoff.interest)} in interest.` : ''}`
          }</p>
          <p style="font-size:.88rem;">Illustrative estimate: real credit card issuers calculate daily balances and interest slightly differently. Try the <a href="../tools/#payoff" style="color:var(--gold);">Credit Card Payoff Calculator →</a></p>
        </div>

        <div class="eg-actions">
          <button type="button" class="eg-btn eg-btn-secondary" id="cc-back-2">← Adjust purchases</button>
          <button type="button" class="eg-btn" id="cc-restart">Try another card</button>
        </div>`;

      ccRoot.querySelectorAll('[data-cc-pay]').forEach(btn => {
        btn.addEventListener('click', () => {
          chosenPayMode = btn.dataset.ccPay;
          renderCC();
        });
      });
      ccRoot.querySelector('#cc-back-2')?.addEventListener('click', () => { step = 2; renderCC(); });
      ccRoot.querySelector('#cc-restart')?.addEventListener('click', () => { step = 1; chosenPayMode = 'full'; renderCC(); });
    }

    renderCC();
  }

  /* =====================================================================
     GAME 2: Money Life Simulator
     ===================================================================== */
  const lsRoot = document.querySelector('#ls-game-root');
  if (lsRoot) {
    const PROFILES = [
      {
        id: 'jordan', role: 'Part-time Student Worker', name: 'Jordan',
        location: 'Shared apartment near campus', credit: 'Thin (1 starter card)',
        income: 1500, expenses: 1150, cash: 600, debt: 4500, creditHealth: 64,
        summary: 'Balances classes with 20 hours/week at the library. Tight margin, low living costs with roommates.'
      },
      {
        id: 'maya', role: 'First Full-Time Job', name: 'Maya',
        location: 'Mid-size city apartment', credit: 'Fair (2 years history)',
        income: 3900, expenses: 2850, cash: 1800, debt: 18000, creditHealth: 70,
        summary: 'Just graduated with an entry-level role offering a 401(k) match and student loan payments starting soon.'
      },
      {
        id: 'sam', role: 'Commuter & Gig Worker', name: 'Sam',
        location: 'Suburban area (drives daily)', credit: 'Rebuilding',
        income: 2300, expenses: 1850, cash: 750, debt: 2400, creditHealth: 56,
        summary: 'Variable delivery-app income plus car insurance and gas. Needs a buffer for slow weeks or repairs.'
      }
    ];

    const EVENTS = [
      {
        month: 'Month 1', title: 'Unexpected $420 expense',
        prompt: 'A laptop charger/battery fails right before midterms (or your car needs a new tire). How do you cover it?',
        choices: [
          { label: 'Pay from cash savings', delta: { cash: -420, debt: 0, credit: 2 }, note: 'Avoids high-interest debt, though your cash cushion is temporarily thinner.' },
          { label: 'Put it on a credit card and pay minimums', delta: { cash: 0, debt: 420, credit: -4 }, note: 'Protects checking cash today, but adds debt that accrues interest each month.' },
          { label: 'Split it: $200 cash + $220 short-term payoff plan', delta: { cash: -200, debt: 220, credit: 0 }, note: 'Balances cash protection with less debt to pay off over the next paycheck.' }
        ]
      },
      {
        month: 'Month 2', title: 'Extra shift or weekend overtime',
        prompt: 'You pick up an extra $350 after taxes this month. Where does it go?',
        choices: [
          { label: 'Send all $350 to emergency savings', delta: { cash: 350, debt: 0, credit: 1 }, note: 'Builds a buffer so the next surprise is less likely to go on credit.' },
          { label: 'Put $350 toward existing debt', delta: { cash: 0, debt: -350, credit: 4 }, note: 'Reduces future interest cost and improves utilization if it was card debt.' },
          { label: 'Spend $200 on a break, save $150', delta: { cash: 150, debt: 0, credit: 0 }, note: 'Moderate approach—keeps morale sustainable while still moving cash up slightly.' }
        ]
      },
      {
        month: 'Month 3', title: 'Subscription & food creep',
        prompt: 'Reviewing your bank app, delivery apps and three unused subscriptions add up to $130/month.',
        choices: [
          { label: 'Cancel unused subs & cook more (save $100/mo)', delta: { cash: 100, debt: 0, credit: 0, surplus: 100 }, note: 'Frees up recurring monthly breathing room without cutting everything fun.' },
          { label: 'Keep everything as-is for convenience', delta: { cash: -100, debt: 0, credit: 0 }, note: 'Saves time during a busy stretch, but reduces how much stays left over.' }
        ]
      },
      {
        month: 'Month 4', title: '0% promotional financing offer',
        prompt: 'A store offers a $600 upgrade at 0% interest for 6 months—if paid in full on time—otherwise 28% retroactive APR.',
        choices: [
          { label: 'Skip it and wait until you have the cash', delta: { cash: 0, debt: 0, credit: 2 }, note: 'Zero risk of forgetting the promo deadline or taking on extra monthly payments.' },
          { label: 'Take the offer and auto-pay $100/mo', delta: { cash: -100, debt: 500, credit: 1 }, note: 'Works if the budget reliably covers $100/mo and finishes before the deadline.' },
          { label: 'Take the offer and figure out payments later', delta: { cash: 0, debt: 600, credit: -5 }, note: 'High risk: missing the promo deadline can trigger steep retroactive interest.' }
        ]
      },
      {
        month: 'Month 5', title: 'Housing & bill planning',
        prompt: 'Next term’s housing renewal offers a choice on monthly living costs.',
        choices: [
          { label: 'Lower-cost shared option (keeps $180/mo free)', delta: { cash: 180, debt: 0, credit: 2, surplus: 180 }, note: 'Housing is usually the biggest expense; keeping it lower gives every other goal more room.' },
          { label: 'Pay $180/mo more for extra privacy/shorter commute', delta: { cash: -180, debt: 0, credit: 0, surplus: -180 }, note: 'Valid lifestyle trade-off if it genuinely saves commuting costs or stress—just leaves less margin.' }
        ]
      },
      {
        month: 'Month 6', title: 'Building the next habit',
        prompt: 'At the halfway mark of the year, which automatic habit do you set up?',
        choices: [
          { label: 'Auto-transfer $75 every payday into savings', delta: { cash: 150, debt: 0, credit: 2 }, note: 'Small automated deposits remove willpower from saving.' },
          { label: 'Auto-pay full statement balance on credit card', delta: { cash: 0, debt: -150, credit: 5 }, note: 'Helps protect on-time payment history and avoid purchase interest.' },
          { label: 'Wait until next semester to decide', delta: { cash: 0, debt: 0, credit: -1 }, note: 'Delaying means relying on manual decisions each month.' }
        ]
      }
    ];

    let profile = null;
    let state = null;
    let evIdx = 0;
    let lastNote = '';
    let historyLog = [];

    function renderLS() {
      if (!profile) {
        lsRoot.innerHTML = `
          <p class="eg-note">All character profiles and numbers are fictional illustrations. Choices show trade-offs—not one universal “right” answer.</p>
          <div class="ls-profiles">
            ${PROFILES.map(p => `
              <button type="button" class="ls-profile-card" data-ls-prof="${p.id}">
                <span>${esc(p.role)}</span>
                <h3>${esc(p.name)}</h3>
                <p>${esc(p.summary)}</p>
                <div class="ls-profile-stats">
                  <div>Income: <strong>${fmtMoney(p.income)}/mo</strong></div>
                  <div>Core expenses: <strong>${fmtMoney(p.expenses)}/mo</strong></div>
                  <div>Starting cash: <strong>${fmtMoney(p.cash)}</strong></div>
                  <div>Credit history: <strong>${esc(p.credit)}</strong></div>
                </div>
              </button>
            `).join('')}
          </div>`;
        lsRoot.querySelectorAll('[data-ls-prof]').forEach(btn => {
          btn.addEventListener('click', () => {
            profile = PROFILES.find(p => p.id === btn.dataset.lsProf);
            state = {
              cash: profile.cash,
              debt: profile.debt,
              credit: profile.creditHealth,
              surplus: profile.income - profile.expenses
            };
            evIdx = 0;
            lastNote = '';
            historyLog = [];
            renderLS();
          });
        });
        return;
      }

      const metersHtml = `<div class="ls-meters">
        <div class="ls-meter"><span>Cash buffer</span><strong>${fmtMoney(state.cash)}</strong></div>
        <div class="ls-meter"><span>Total debt</span><strong>${fmtMoney(state.debt)}</strong></div>
        <div class="ls-meter"><span>Monthly margin</span><strong>${fmtMoney(state.surplus)}/mo</strong></div>
        <div class="ls-meter"><span>Credit indicator</span><strong>${Math.max(0, Math.min(100, state.credit))}/100</strong></div>
      </div>`;

      if (evIdx >= EVENTS.length) {
        lsRoot.innerHTML = metersHtml + `
          <div class="cc-outcome-card">
            <span class="page-kicker" style="margin:0;">6-month check-in · ${esc(profile.name)}</span>
            <h3 style="margin-top:6px;">Start vs. Month 6</h3>
            <div class="cc-stat-rows">
              <div><span>Cash buffer</span><strong>${fmtMoney(profile.cash)} → ${fmtMoney(state.cash)}</strong></div>
              <div><span>Total debt</span><strong>${fmtMoney(profile.debt)} → ${fmtMoney(state.debt)}</strong></div>
              <div><span>Monthly margin</span><strong>${fmtMoney(profile.income - profile.expenses)}/mo → ${fmtMoney(state.surplus)}/mo</strong></div>
              <div><span>Credit indicator (illustrative)</span><strong>${profile.creditHealth}/100 → ${Math.max(0, Math.min(100, state.credit))}/100</strong></div>
            </div>
            <p style="margin-top:14px;">Notice how small recurring decisions (subscriptions, housing margin, paying on time) compound alongside surprise expenses. Ready to map your own rough numbers? Try the <a href="../course/#module-10" style="color:var(--gold);">FIN 101 Money Plan Worksheet →</a></p>
          </div>
          <div class="eg-actions">
            <button type="button" class="eg-btn" id="ls-restart">Choose another profile</button>
          </div>`;
        lsRoot.querySelector('#ls-restart')?.addEventListener('click', () => { profile = null; renderLS(); });
        return;
      }

      const ev = EVENTS[evIdx];
      lsRoot.innerHTML = metersHtml + `
        <span class="page-kicker">${esc(profile.name)} · ${esc(ev.month)} (${evIdx + 1} of ${EVENTS.length})</span>
        <h3 style="margin:6px 0 8px;font:400 1.6rem Georgia,serif;">${esc(ev.title)}</h3>
        <p style="margin:0;color:var(--muted);line-height:1.58;">${esc(ev.prompt)}</p>
        <div class="ls-choices">
          ${ev.choices.map((c, idx) => `<button type="button" class="ls-choice-btn" data-ls-choice="${idx}"${lastNote ? ' disabled' : ''}>${esc(c.label)}</button>`).join('')}
        </div>
        ${lastNote ? `<div class="cc-outcome-card"><p>${esc(lastNote)}</p></div><div class="eg-actions"><button type="button" class="eg-btn" id="ls-next">${evIdx + 1 < EVENTS.length ? 'Next month →' : 'See 6-month summary →'}</button></div>` : ''}
        <div class="eg-actions"><button type="button" class="eg-btn eg-btn-secondary" id="ls-switch">Switch profile</button></div>`;

      lsRoot.querySelectorAll('[data-ls-choice]').forEach(btn => {
        btn.addEventListener('click', () => {
          const ch = ev.choices[Number(btn.dataset.lsChoice)];
          state.cash += ch.delta.cash || 0;
          state.debt = Math.max(0, state.debt + (ch.delta.debt || 0));
          state.credit = Math.max(0, Math.min(100, state.credit + (ch.delta.credit || 0)));
          state.surplus += ch.delta.surplus || 0;
          lastNote = ch.note;
          historyLog.push(`${ev.month}: ${ch.label}`);
          renderLS();
        });
      });
      lsRoot.querySelector('#ls-next')?.addEventListener('click', () => {
        evIdx += 1;
        lastNote = '';
        renderLS();
      });
      lsRoot.querySelector('#ls-switch')?.addEventListener('click', () => { profile = null; renderLS(); });
    }

    renderLS();
  }

  /* =====================================================================
     GAME 3: Which Choice Costs More?
     ===================================================================== */
  const wcRoot = document.querySelector('#wc-game-root');
  if (wcRoot) {
    const ROUNDS = [
      {
        title: 'Round 1 · Car loan offer',
        prompt: 'Both options finance the same $18,000 car purchase. Which choice costs MORE in total?',
        a: { label: 'Option A', title: '$323/mo for 72 months', desc: 'Lower monthly payment, 8.9% APR loan term of 6 years.', total: 23256, display: '~$23,256 total (~$5,256 interest)' },
        b: { label: 'Option B', title: '$427/mo for 48 months', desc: 'Higher monthly payment, 6.5% APR loan term of 4 years.', total: 20496, display: '~$20,496 total (~$2,496 interest)' },
        moreKey: 'a',
        reason: 'Even though Option A looks cheaper each month ($323 vs. $427), stretching the loan out two extra years at a higher APR adds about $2,760 more in total interest.'
      },
      {
        title: 'Round 2 · Buying a $1,200 laptop',
        prompt: 'Which choice costs MORE in total to own the same $1,200 laptop?',
        a: { label: 'Option A', title: 'Put $1,200 on a 24.99% APR card', desc: 'Pay $50/month until the balance reaches $0.', total: 1715, display: '~$1,715 total (~$515 interest, ~35 months)' },
        b: { label: 'Option B', title: 'Save $150/month for 8 months', desc: 'Buy it outright with cash once saved.', total: 1200, display: '$1,200 total ($0 interest)' },
        moreKey: 'a',
        reason: 'Paying $50/month on a 24.99% APR credit card drags repayment out nearly three years and adds over $500 in interest—nearly 43% extra on top of the laptop price.'
      },
      {
        title: 'Round 3 · Holding a $3,000 emergency fund',
        prompt: 'After 3 years (ignoring taxes), which choice costs you MORE in missed interest?',
        a: { label: 'Option A', title: '0.01% APY checking account', desc: 'Leaves $3,000 earning roughly $0.90 total over 3 years.', total: 393, display: '~$3,001 balance (~$393 less earned)' },
        b: { label: 'Option B', title: '4.20% APY high-yield savings', desc: 'Compounds to roughly $3,394 over 3 years.', total: 0, display: '~$3,394 balance (+$394 earned)' },
        moreKey: 'a',
        reason: 'Keeping an emergency cushion in a near-zero-interest account gives up roughly $393 in interest over 3 years in this example. Rates change over time, so compare current terms.'
      },
      {
        title: 'Round 4 · Paying off a $2,000 credit card',
        prompt: 'On a $2,000 balance at 22.99% APR with no new charges, which plan costs MORE in total?',
        a: { label: 'Option A', title: 'Pay $120/month', desc: 'Higher monthly payment clears the card sooner.', total: 2438, display: '~$2,438 total (~$438 interest, ~21 months)' },
        b: { label: 'Option B', title: 'Pay $60/month', desc: 'Smaller monthly payment stretches it out.', total: 3294, display: '~$3,294 total (~$1,294 interest, ~55 months)' },
        moreKey: 'b',
        reason: 'Doubling the payment cuts payoff time from nearly 4.5 years down to under 2 years and saves roughly $856 in interest.'
      },
      {
        title: 'Round 5 · Index fund annual fees',
        prompt: 'Suppose $5,000 earns a hypothetical 6% gross return annually for 25 years. Which choice costs MORE in fees?',
        a: { label: 'Option A', title: '0.10% annual expense ratio', desc: 'Net 5.90%/yr illustrative return.', total: 0, display: '~$20,975 ending balance' },
        b: { label: 'Option B', title: '1.00% annual expense ratio', desc: 'Net 5.00%/yr illustrative return.', total: 4043, display: '~$16,932 ending balance (~$4,043 less)' },
        moreKey: 'b',
        reason: 'A 0.90% fee difference looks small each year, but compounded over 25 years on a growing balance it takes roughly $4,043 from the ending value. Returns are hypothetical.'
      }
    ];

    let rIdx = 0;
    let picked = null;
    let rightCount = 0;

    function renderWC() {
      if (rIdx >= ROUNDS.length) {
        wcRoot.innerHTML = `
          <div class="cc-outcome-card">
            <span class="page-kicker" style="margin:0;">Complete</span>
            <h3 style="margin-top:6px;">You spotted ${rightCount} of ${ROUNDS.length} higher-cost choices</h3>
            <p>Notice the recurring pattern: monthly payments hide total cost, while APR, time, and annual fees drive the real gap. Try plugging your own numbers into the <a href="../tools/" style="color:var(--gold);">calculators on the Tools page →</a></p>
          </div>
          <div class="eg-actions">
            <button type="button" class="eg-btn" id="wc-restart">Play again</button>
          </div>`;
        wcRoot.querySelector('#wc-restart')?.addEventListener('click', () => { rIdx = 0; picked = null; rightCount = 0; renderWC(); });
        return;
      }

      const r = ROUNDS[rIdx];
      const cls = key => {
        if (!picked) return '';
        if (key === r.moreKey) return 'picked-right';
        if (key === picked) return 'picked-wrong';
        return '';
      };

      wcRoot.innerHTML = `
        <span class="page-kicker">${esc(r.title)} · ${rIdx + 1} of ${ROUNDS.length}</span>
        <p class="eg-intro" style="margin-bottom:8px;">${esc(r.prompt)}</p>
        <div class="wc-cards">
          <button type="button" class="wc-card ${cls('a')}" data-wc-pick="a"${picked ? ' disabled' : ''}>
            <span class="wc-card-label">${esc(r.a.label)}</span>
            <h3>${esc(r.a.title)}</h3>
            <p>${esc(r.a.desc)}</p>
            ${picked ? `<div class="wc-reveal">${esc(r.a.display)}</div>` : ''}
          </button>
          <button type="button" class="wc-card ${cls('b')}" data-wc-pick="b"${picked ? ' disabled' : ''}>
            <span class="wc-card-label">${esc(r.b.label)}</span>
            <h3>${esc(r.b.title)}</h3>
            <p>${esc(r.b.desc)}</p>
            ${picked ? `<div class="wc-reveal">${esc(r.b.display)}</div>` : ''}
          </button>
        </div>
        ${picked ? `
          <div class="cc-outcome-card">
            <h3>${picked === r.moreKey ? `Right — ${r.moreKey === 'a' ? 'Option A' : 'Option B'} costs more` : `Good check — ${r.moreKey === 'a' ? 'Option A' : 'Option B'} actually costs more`}</h3>
            <p>${esc(r.reason)}</p>
            <p style="font-size:.86rem;">Illustrative math only — actual rates, terms, and fees vary.</p>
          </div>
          <div class="eg-actions">
            <button type="button" class="eg-btn" id="wc-next">${rIdx + 1 < ROUNDS.length ? 'Next scenario →' : 'See summary →'}</button>
          </div>` : ''}`;

      wcRoot.querySelectorAll('[data-wc-pick]').forEach(btn => {
        btn.addEventListener('click', () => {
          picked = btn.dataset.wcPick;
          if (picked === r.moreKey) rightCount += 1;
          renderWC();
        });
      });
      wcRoot.querySelector('#wc-next')?.addEventListener('click', () => {
        rIdx += 1;
        picked = null;
        renderWC();
      });
    }

    renderWC();
  }
})();
