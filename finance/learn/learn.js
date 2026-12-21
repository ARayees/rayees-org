/* Learn page — single authoritative state.
   THE STATE BUG FIX: there is exactly one state object, `state.id`.
   The H1, the browser title, the URL hash, the topic-index selection,
   the article heading and the article body are ALL rendered from
   state.id by renderAll(). There is no independent H1 timer anywhere
   in this file (the old setInterval cycle that made the H1 say
   "inflation" while the article was about Roth IRA is gone).
   Navigation uses history.pushState for user selections; back/forward
   is handled by the hashchange listener, which re-renders from the
   hash. replaceState is used only once, on load, to repair an
   invalid hash — never during navigation, so back/forward is intact. */
'use strict';

const $ = s => document.querySelector(s);
const DEFAULT_ID = 'compound-growth';

/* ---------- formatting: never leak long floats ---------- */
function money(n) {
  const v = Math.round(Number(n) || 0);
  const sign = v < 0 ? '-' : '';
  return sign + '$' + Math.abs(v).toLocaleString('en-US');
}
function money2(n) { /* exactly 2 decimals, e.g. $52.06 — never a long float leak */
  const v = Number(n) || 0;
  return (v < 0 ? '-$' : '$') + Math.abs(v).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}
function pct(n, d) { return (Number(n) || 0).toFixed(d === undefined ? 1 : d) + '%'; }
function getNum(root, field) {
  const el = root.querySelector('[data-field="' + field + '"]');
  const v = el ? parseFloat(el.value) : NaN;
  return Number.isFinite(v) ? v : 0;
}
function setOut(root, html) { const o = root.querySelector('[data-output]'); if (o) o.innerHTML = html; }
function setRows(root, rows) {
  const el = root.querySelector('[data-rows]');
  if (el) el.innerHTML = rows.map(r => '<div><span>' + r[0] + '</span><strong' + (r[2] ? ' class="good"' : '') + '>' + r[1] + '</strong></div>').join('');
}
function setNote(root, text) { const el = root.querySelector('[data-note]'); if (el) el.textContent = text; }
function showVals(root) { /* mirror range/slider values into their labels */
  root.querySelectorAll('[data-show]').forEach(s => {
    const inp = root.querySelector('[data-field="' + s.dataset.show + '"]');
    if (inp) s.textContent = inp.value;
  });
}
function fvAnnuityMonthly(pmt, annualRate, months) {
  const r = annualRate / 100 / 12;
  if (r === 0) return pmt * months;
  return pmt * ((Math.pow(1 + r, months) - 1) / r);
}
function fvLump(p, annualRate, years) { return p * Math.pow(1 + annualRate / 100, years); }
function reducedMotion() { return typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches; }

/* ---------- widgets: every one teaches with real, labeled numbers ---------- */
const WIDGETS = {
  budget: {
    title: 'Build a real monthly budget',
    sub: 'Enter your actual numbers. Every dollar is either spent, saved, or left over — the remainder is the truth of the plan.',
    html: `<div class="mini-fields">
      <label>Take-home pay / month ($) <input data-field="income" type="number" min="0" step="50" value="4200"></label>
      <label>Housing ($) <input data-field="housing" type="number" min="0" step="10" value="1500"></label>
      <label>Food ($) <input data-field="food" type="number" min="0" step="10" value="550"></label>
      <label>Transport ($) <input data-field="transport" type="number" min="0" step="10" value="320"></label>
      <label>Fun &amp; flexible ($) <input data-field="fun" type="number" min="0" step="10" value="380"></label>
      <label>Savings &amp; goals ($) <input data-field="savings" type="number" min="0" step="10" value="500"></label>
    </div><strong data-output></strong><div class="widget-rows" data-rows></div>
    <p class="widget-note" data-note></p>`,
    calc(root) {
      const inc = getNum(root, 'income'), h = getNum(root, 'housing'), f = getNum(root, 'food'),
        t = getNum(root, 'transport'), fun = getNum(root, 'fun'), s = getNum(root, 'savings');
      const spent = h + f + t + fun, planned = spent + s, rem = inc - planned;
      setOut(root, money(rem) + '<small>left over each month after everything above is paid and saved</small>');
      setRows(root, [['Total spending (housing + food + transport + fun)', money(spent)], ['Savings &amp; goals', money(s)], ['Planned total', money(planned)], ['Savings rate', pct(inc ? s / inc * 100 : 0), true]]);
      setNote(root, rem < 0
        ? 'This plan spends ' + money(-rem) + ' more than the income covers. Something has to shrink — start with the flexible category, not the savings line.'
        : rem === 0
          ? 'Every dollar has a job and nothing is left unassigned. That works, but there is no cushion for an irregular month.'
          : 'A positive remainder is breathing room. Give it a job too — extra savings, extra debt payment — or it will quietly become spending.');
    }
  },
  saving: {
    title: 'Saving vs. investing: same money, different timeline',
    sub: 'A lump sum left for 10 years. Saving earns a modest, steadier return; investing aims higher but the return is never guaranteed.',
    html: `<div class="mini-fields">
      <label>Amount to set aside ($) <input data-field="amount" type="number" min="0" step="100" value="10000"></label>
      <label>Years until you need it <input data-field="years" type="number" min="1" max="40" step="1" value="10"></label>
      <label>Savings return (% / year) <input data-field="saveRate" type="number" min="0" max="10" step="0.1" value="4"></label>
      <label>Investing return — hypothetical (% / year) <input data-field="investRate" type="number" min="0" max="12" step="0.1" value="6"></label>
    </div><strong data-output></strong><div class="widget-rows" data-rows></div>
    <p class="widget-note" data-note></p>`,
    calc(root) {
      const a = getNum(root, 'amount'), y = getNum(root, 'years'),
        s = fvLump(a, getNum(root, 'saveRate'), y), inv = fvLump(a, getNum(root, 'investRate'), y);
      setOut(root, money(inv - s) + '<small>more from investing, in this hypothetical — and only if the return actually arrives</small>');
      setRows(root, [['Saved (steadier return)', money(s)], ['Invested (hypothetical return)', money(inv)], ['Difference', money(inv - s), true]]);
      setNote(root, 'The gap grows with time, which is exactly why the timeline matters: money needed in 2 years cannot wait out a bad year, while money needed in 20 years can. The investing figure is an illustration, not a promise — real returns vary every year and can be negative.');
    }
  },
  emergency: {
    title: 'Build your emergency-fund target',
    sub: 'Count only essential monthly costs — the bills that do not stop when income does.',
    html: `<div class="mini-fields">
      <label>Essential monthly costs ($) <input data-field="costs" type="number" min="0" step="50" value="3300"></label>
      <label>Target (months) <input data-field="months" type="number" min="1" max="12" step="1" value="4"></label>
      <label>Already saved ($) <input data-field="current" type="number" min="0" step="100" value="3000"></label>
      <label>Monthly contribution ($) <input data-field="monthly" type="number" min="0" step="25" value="300"></label>
    </div><strong data-output></strong><div class="widget-rows" data-rows></div>
    <p class="widget-note" data-note></p>`,
    calc(root) {
      const c = getNum(root, 'costs'), m = getNum(root, 'months'), cur = getNum(root, 'current'), mo = getNum(root, 'monthly');
      const target = c * m, gap = Math.max(0, target - cur);
      const monthsTo = mo > 0 && gap > 0 ? Math.ceil(gap / mo) : 0;
      setOut(root, money(target) + '<small>target reserve — ' + money(c) + ' of essentials × ' + m + ' months</small>');
      setRows(root, [['Already saved', money(cur)], ['Still to save', money(gap), true], ['At your monthly contribution', gap > 0 ? (mo > 0 ? 'about ' + monthsTo + ' months to close the gap' : 'add a monthly contribution to close it') : 'target reached']]);
      setNote(root, gap === 0 ? 'You have the target covered. Keep it in an accessible savings account, separate from everyday spending, and rebuild it after you use it.' : 'Three to six months is the usual starting range. Less stable income, dependents, or a single income argue for the higher end; strong insurance and a second income can argue for the lower end.');
    }
  },
  utilization: {
    title: 'Check your credit utilization',
    sub: 'Utilization is total card balances divided by total card limits. It is recalculated whenever a balance or a limit changes.',
    html: `<div class="mini-fields">
      <label>Total card balances ($) <input data-field="balances" type="number" min="0" step="50" value="1500"></label>
      <label>Total card limits ($) <input data-field="limits" type="number" min="0" step="100" value="6000"></label>
    </div><strong data-output></strong><div class="widget-rows" data-rows></div>
    <p class="widget-note" data-note></p>`,
    calc(root) {
      const b = getNum(root, 'balances'), l = getNum(root, 'limits');
      const u = l > 0 ? b / l * 100 : 0;
      setOut(root, pct(u) + '<small>of your available revolving credit is in use</small>');
      setRows(root, [['Balances', money(b)], ['Limits', money(l)], ['Unused credit', money(Math.max(0, l - b))]]);
      setNote(root, u === 0 ? 'No balance is being carried. Utilization is 0%, which is fine — but a card with no reported use at all adds little history.' : u < 10 ? 'Under 10% is generally viewed as low utilization.' : u < 30 ? 'Under 30% is a common rule of thumb, but lower is usually better — and paying on time matters more than chasing a perfect percentage.' : 'At 30% or above, utilization is likely weighing on a credit score. Paying balances down — and not adding new charges — is the direct fix.');
    }
  },
  apr: {
    title: 'What one month of APR actually costs',
    sub: 'Credit-card interest is charged monthly on the balance, at APR ÷ 12. The formula is shown, and every figure is rounded to exactly two decimals.',
    html: `<div class="mini-fields">
      <label>Card balance ($) <input data-field="balance" type="number" min="0" step="50" value="2500"></label>
      <label>APR (%) <input data-field="apr" type="number" min="0" max="40" step="0.01" value="24.99"></label>
    </div><strong data-output></strong><div class="widget-rows" data-rows></div>
    <p class="widget-note" data-note></p>`,
    calc(root) {
      const b = getNum(root, 'balance'), apr = getNum(root, 'apr');
      const monthly = b * apr / 1200;
      setOut(root, money2(monthly) + '<small>interest in one month if the balance stays unpaid</small>');
      setRows(root, [['Balance', money(b)], ['APR', pct(apr, 2)], ['Monthly interest', money2(monthly), true], ['If the same balance sat unpaid for 12 months', money2(monthly * 12) + ' of interest (simple estimate, before compounding)']]);
      setNote(root, 'Formula: monthly interest = balance × APR ÷ 12. For these numbers: $2,500 × 24.99% ÷ 12 = $52.06. Paying the statement balance in full by the due date avoids this interest entirely on new purchases — that is the single most valuable card habit.');
    }
  },
  compound: {
    title: 'See the pieces: contributions are not growth',
    sub: 'Monthly contributions, investment returns, and compounding are three different things. This breaks them apart.',
    html: `<div class="mini-fields">
      <label>Monthly contribution ($) <input data-field="monthly" type="number" min="0" step="25" value="250"></label>
      <label>Years <input data-field="years" type="number" min="1" max="50" step="1" value="20"></label>
      <label>Hypothetical return (% / year) <input data-field="rate" type="number" min="0" max="12" step="0.1" value="6"></label>
    </div><strong data-output></strong><div class="widget-rows" data-rows></div>
    <p class="widget-note" data-note></p>`,
    calc(root) {
      const m = getNum(root, 'monthly'), y = getNum(root, 'years'), r = getNum(root, 'rate');
      const balance = fvAnnuityMonthly(m, r, Math.round(y * 12));
      const contrib = m * Math.round(y * 12), growth = balance - contrib;
      setOut(root, money(balance) + '<small>estimated balance after ' + y + ' years at a hypothetical ' + pct(r) + ' annual return, compounded monthly</small>');
      setRows(root, [['You contributed', money(contrib)], ['Investment returns added', money(growth), true], ['Growth as a share of the ending balance', pct(balance ? growth / balance * 100 : 0)]]);
      setNote(root, 'Contributions are money you put in. Returns are what the investments earn. Compounding is returns earning further returns in later years — which is why the growth line eventually overtakes the contributions line. The 6% return is hypothetical; real returns vary and are never guaranteed.');
    }
  },
  allocation: {
    title: 'One stock falls 40%. Two portfolios feel it differently.',
    sub: 'Both portfolios start at $10,000. Move the slider: one holding drops, everything else stays flat, and watch what each portfolio loses.',
    html: `<div class="mini-fields">
      <label>Drop in the single stock (%) — <span data-show="drop">40</span>% <input data-field="drop" type="range" min="10" max="90" step="5" value="40"></label>
      <label>Portfolio size ($) <input data-field="size" type="number" min="1000" step="500" value="10000"></label>
    </div><strong data-output></strong><div class="widget-bars" data-bars></div><div class="widget-rows" data-rows></div>
    <p class="widget-note" data-note></p>`,
    calc(root) {
      showVals(root);
      const size = getNum(root, 'size'), drop = getNum(root, 'drop');
      const conc = size * (1 - drop / 100), div = size - (size / 10) * drop / 100;
      setOut(root, money(div - conc) + '<small>less lost by the spread-out portfolio in this one-stock drop</small>');
      const bars = root.querySelector('[data-bars]');
      if (bars) {
        const w = v => Math.max(4, Math.round(v / size * 100));
        bars.innerHTML = '<div class="bar-row"><span>Concentrated — 1 stock</span><span class="bar-track"><i style="width:' + w(conc) + '%"></i></span><strong class="bar-val">' + money(conc) + '</strong></div>'
          + '<div class="bar-row"><span>Spread — 10 holdings</span><span class="bar-track"><i class="alt" style="width:' + w(div) + '%"></i></span><strong class="bar-val">' + money(div) + '</strong></div>';
      }
      setRows(root, [['Concentrated loss', '−' + money(size - conc)], ['Spread-out loss', '−' + money(size - div), true]]);
      setNote(root, 'Diversification did not prevent a loss — the spread portfolio still fell. What it did was shrink the damage from one bad outcome from ' + money(size - conc) + ' to ' + money(size - div) + '. That is the whole point: not avoiding risk, but refusing to let one company decide your result. A diversified portfolio can still fall when the whole market falls.');
    }
  },
  fees: {
    title: 'The dollar cost of a 0.90% fee gap',
    sub: '$10,000 invested once, 6% gross return, 20 years. The only difference is the annual fee.',
    html: `<div class="mini-fields">
      <label>Starting balance ($) <input data-field="amount" type="number" min="0" step="500" value="10000"></label>
      <label>Years <input data-field="years" type="number" min="1" max="40" step="1" value="20"></label>
    </div><strong data-output></strong><div class="widget-bars" data-bars></div><div class="widget-rows" data-rows></div>
    <p class="widget-note" data-note></p>`,
    calc(root) {
      const a = getNum(root, 'amount'), y = getNum(root, 'years');
      const low = fvLump(a, 5.9, y), high = fvLump(a, 5.0, y);
      setOut(root, money(low - high) + '<small>more in your pocket with the 0.10% fund after ' + y + ' years</small>');
      const bars = root.querySelector('[data-bars]');
      if (bars) {
        const w = v => Math.max(4, Math.round(v / low * 100));
        bars.innerHTML = '<div class="bar-row"><span>0.10% fee (5.90% net)</span><span class="bar-track"><i style="width:' + w(low) + '%"></i></span><strong class="bar-val">' + money(low) + '</strong></div>'
          + '<div class="bar-row"><span>1.00% fee (5.00% net)</span><span class="bar-track"><i class="alt" style="width:' + w(high) + '%"></i></span><strong class="bar-val">' + money(high) + '</strong></div>';
      }
      setRows(root, [['0.10% fund after ' + y + ' years', money(low)], ['1.00% fund after ' + y + ' years', money(high)], ['Fees cost you', money(low - high), true]]);
      setNote(root, 'A fee looks tiny as a percentage — 0.90% — but it is charged every year on a growing balance, so it compounds against you. Check the expense ratio before you invest, and compare it on otherwise similar funds. Returns shown are hypothetical and before tax.');
    }
  },
  inflation: {
    title: 'Change the inflation rate. Watch purchasing power move.',
    sub: 'The same future dollars are worth less in today’s purchasing power when prices rise faster.',
    html: `<div class="mini-fields">
      <label>Future amount ($) <input data-field="amount" type="number" min="0" step="500" value="10000"></label>
      <label>Years from now <input data-field="years" type="number" min="1" max="40" step="1" value="10"></label>
      <label>Inflation rate (%) — <span data-show="rate">2.5</span>% <input data-field="rate" type="range" min="0" max="8" step="0.1" value="2.5"></label>
    </div><strong data-output></strong><div class="widget-rows" data-rows></div>
    <p class="widget-note" data-note></p>`,
    calc(root) {
      showVals(root);
      const a = getNum(root, 'amount'), y = getNum(root, 'years'), r = getNum(root, 'rate');
      const real = a / Math.pow(1 + r / 100, y);
      setOut(root, money(real) + '<small>what ' + money(a) + ' in ' + y + ' years buys in today’s dollars at ' + pct(r) + ' inflation</small>');
      setRows(root, [['Future dollars', money(a)], ['Purchasing power lost', money(a - real)], ['What $100 today buys in ' + y + ' years', money(100 / Math.pow(1 + r / 100, y)), true]]);
      setNote(root, 'At 2.5% inflation, $10,000 in 10 years is worth about $7,812 in today’s dollars — $10,000 ÷ 1.025^10. At 3% it is about $7,441. That is why long-term plans quote returns after inflation: a 6% return with 2.5% inflation is roughly a 3.5% real return, and the real return is what raises your standard of living.');
    }
  },
  retirement: {
    title: 'Roth vs. traditional: it is mostly a tax-rate bet',
    sub: 'Start with the same $6,000 of pre-tax income. The Roth pays tax now and nothing later; the traditional defers the tax to withdrawal.',
    html: `<div class="mini-fields">
      <label>Pre-tax income to invest ($) <input data-field="amount" type="number" min="0" step="500" value="6000"></label>
      <label>Your tax rate now (%) <input data-field="nowRate" type="number" min="0" max="50" step="1" value="22"></label>
      <label>Your tax rate in retirement (%) <input data-field="retRate" type="number" min="0" max="50" step="1" value="22"></label>
      <label>Years until withdrawal <input data-field="years" type="number" min="1" max="50" step="1" value="30"></label>
    </div><strong data-output></strong><div class="widget-rows" data-rows></div>
    <p class="widget-note" data-note></p>
    <p class="widget-assumption"><b>Assumptions, stated plainly:</b> 6% annual growth, no fees, qualified Roth withdrawal (account open 5+ years, age 59½+), and the traditional withdrawal fully taxed as income. Real rules have limits and exceptions — check current IRS rules before deciding.</p>`,
    calc(root) {
      const a = getNum(root, 'amount'), now = getNum(root, 'nowRate'), ret = getNum(root, 'retRate'), y = getNum(root, 'years');
      const growth = Math.pow(1.06, y);
      const roth = a * (1 - now / 100) * growth;
      const trad = a * growth * (1 - ret / 100);
      const winner = roth > trad ? 'Roth IRA' : trad > roth ? 'Traditional IRA' : 'Neither — a tie';
      setOut(root, money(Math.max(roth, trad)) + '<small>after-tax withdrawal from the better option in this comparison — ' + winner + '</small>');
      setRows(root, [['Roth IRA — pay ' + pct(now, 0) + ' tax now, withdraw tax-free', money(roth), roth >= trad], ['Traditional IRA — pay ' + pct(ret, 0) + ' tax at withdrawal', money(trad), trad > roth], ['Tax paid, Roth', money(a * now / 100)], ['Tax paid, traditional', money(a * growth * ret / 100)]]);
      setNote(root, now === ret ? 'When the tax rate is the same now and in retirement, the two come out exactly equal — the math cancels. The Roth wins when your rate in retirement will be higher; the traditional wins when it will be lower. That is the decision: your future tax rate, not the account name.' : ret > now ? 'The Roth wins here because your retirement tax rate is higher than today’s rate — you pay tax now, at the lower rate, and never again.' : 'The traditional wins here because your retirement tax rate is lower than today’s rate, so deferring the tax bill pays off.');
    }
  },
  match: {
    title: 'The employer match: free money with a threshold',
    sub: 'Assumption, stated up front: your employer matches 100% of what you contribute on the first 4% of your pay. Contribute less than 4%, and part of the match is never paid.',
    html: `<div class="mini-fields">
      <label>Annual salary ($) <input data-field="salary" type="number" min="0" step="1000" value="65000"></label>
      <label>Your contribution (% of pay) <input data-field="contrib" type="number" min="0" max="20" step="0.5" value="2"></label>
    </div><strong data-output></strong><div class="widget-rows" data-rows></div>
    <p class="widget-note" data-note></p>
    <p class="widget-assumption"><b>Match formula used here:</b> 100% match on the first 4% of pay. Real formulas vary — 50% on the first 6%, a dollar cap, a vesting schedule. Find yours in your plan documents before relying on this number.</p>`,
    calc(root) {
      const sal = getNum(root, 'salary'), c = getNum(root, 'contrib');
      const matched = Math.min(c, 4), employer = sal * matched / 100, left = sal * Math.max(0, 4 - c) / 100;
      setOut(root, money(employer) + '<small>employer match per year at your current contribution rate</small>');
      setRows(root, [['Your contribution', money(sal * c / 100) + ' / year'], ['Employer match you receive', money(employer)], ['Full match available (4% of pay)', money(sal * 0.04)], ['Money left on the table', money(left), left > 0]]);
      setNote(root, left > 0 ? 'Contributing ' + pct(c) + ' captures only ' + money(employer) + ' of a possible ' + money(sal * 0.04) + ' match — ' + money(left) + ' a year is never paid. Raising your contribution to 4% costs ' + money(left) + ' of pay and gains the same ' + money(left) + ' from your employer: an instant 100% return on that slice.' : 'You are capturing the full match. Every dollar of the 4% match is yours (subject to vesting). Further contributions are still valuable, but they no longer come with free matching money.');
    }
  },
  college: {
    title: 'Starting at birth vs. starting at age 10',
    sub: '$200 a month, 6% hypothetical annual return, until age 18. The only difference is when the saving starts.',
    html: `<div class="mini-fields">
      <label>Monthly saving ($) <input data-field="monthly" type="number" min="0" step="25" value="200"></label>
      <label>Hypothetical return (% / year) <input data-field="rate" type="number" min="0" max="10" step="0.1" value="6"></label>
    </div><strong data-output></strong><div class="widget-bars" data-bars></div><div class="widget-rows" data-rows></div>
    <p class="widget-note" data-note></p>
    <p class="widget-assumption"><b>Note:</b> many states offer a state income-tax deduction or credit for 529 contributions, and rules differ by state. A state benefit can matter, but it rarely outweighs a high-fee plan — compare fees first, then the state benefit.</p>`,
    calc(root) {
      const m = getNum(root, 'monthly'), r = getNum(root, 'rate');
      const birth = fvAnnuityMonthly(m, r, 216), late = fvAnnuityMonthly(m, r, 96);
      setOut(root, money(birth - late) + '<small>more by starting at birth instead of age 10 — on the same $200 a month</small>');
      const bars = root.querySelector('[data-bars]');
      if (bars) {
        const w = v => Math.max(4, Math.round(v / birth * 100));
        bars.innerHTML = '<div class="bar-row"><span>From birth (18 years)</span><span class="bar-track"><i style="width:' + w(birth) + '%"></i></span><strong class="bar-val">' + money(birth) + '</strong></div>'
          + '<div class="bar-row"><span>From age 10 (8 years)</span><span class="bar-track"><i class="alt" style="width:' + w(late) + '%"></i></span><strong class="bar-val">' + money(late) + '</strong></div>';
      }
      setRows(root, [['From birth — you paid in', money(m * 216)], ['From birth — balance at 18', money(birth)], ['From age 10 — you paid in', money(m * 96)], ['From age 10 — balance at 18', money(late), true]]);
      setNote(root, 'Starting at birth means paying in $43,200 over 18 years and ending with about $77,471. Starting at 10 means paying in $19,200 and ending with about $24,566. The early starter paid in only $24,000 more but ends with about $52,905 more — the extra eight years did most of the work. Returns are hypothetical; a 529 balance can fall, and unused funds have rules for what they can be used for.');
    }
  },
  networth: {
    title: 'Take a net-worth snapshot',
    sub: 'Net worth is what you own minus what you owe, at one moment in time. Use consistent values and update it on a schedule.',
    html: `<div class="mini-fields">
      <label>Cash &amp; investments ($) <input data-field="cashAssets" type="number" min="0" step="500" value="20000"></label>
      <label>Home &amp; other assets ($) <input data-field="otherAssets" type="number" min="0" step="500" value="25000"></label>
      <label>Mortgage &amp; loans ($) <input data-field="loans" type="number" min="0" step="500" value="15000"></label>
      <label>Cards &amp; other debts ($) <input data-field="cards" type="number" min="0" step="100" value="3000"></label>
    </div><strong data-output></strong><div class="widget-rows" data-rows></div>
    <p class="widget-note" data-note></p>`,
    calc(root) {
      const assets = getNum(root, 'cashAssets') + getNum(root, 'otherAssets');
      const debts = getNum(root, 'loans') + getNum(root, 'cards');
      const nw = assets - debts;
      setOut(root, (nw < 0 ? '−' : '') + money(Math.abs(nw)) + '<small>your net worth right now — assets minus debts</small>');
      setRows(root, [['Total assets', money(assets)], ['Total debts', money(debts)], ['Debts as a share of assets', pct(assets ? debts / assets * 100 : 0)]]);
      setNote(root, nw < 0 ? 'A negative net worth is common early in adult life — student loans and a car loan against modest assets. The direction matters more than the number: assets rising, debts falling, or both.' : 'This is a snapshot, not a score of personal value. Track the same components the same way each quarter; the trend — assets growing, debts shrinking — is the useful signal.');
    }
  }
};

/* ---------- the 13 lessons: real depth, worked numbers, real sources ---------- */
const SOURCES = {
  cfpb: ['Consumer Financial Protection Bureau', 'https://www.consumerfinance.gov/'],
  sec: ['U.S. Securities and Exchange Commission — Investor.gov', 'https://www.investor.gov/'],
  irs: ['Internal Revenue Service', 'https://www.irs.gov/'],
  fed: ['Federal Reserve', 'https://www.federalreserve.gov/'],
  finra: ['FINRA', 'https://www.finra.org/']
};

const LESSONS = [
{
  id: 'budget', title: 'Cash-flow planning', category: 'Foundation', accent: '#b89558',
  summary: 'Give current income a deliberate job.',
  lede: `A budget is not a punishment for spending. It is a decision made once, in advance, about what your money is for — so you do not have to renegotiate it every time you open your wallet.`,
  def: `Cash-flow planning means assigning every dollar of take-home pay to a job before the month begins: required costs (housing, food, transport, insurance), flexible spending, future goals (savings, debt payoff), and irregular costs (car repairs, gifts, annual bills) that do not arrive monthly but always arrive eventually.`,
  why: `Without a plan, spending is decided by whatever is in front of you, and the important-but-not-urgent things — savings, extra debt payments — get whatever is left, which is usually nothing. With a plan, the priorities are funded first and the trade-offs are explicit: if the holiday costs more, something named has to cost less.`,
  example: `<p>Take-home pay of <b>$4,200 a month</b>, planned like this:</p>
  <table class="worked"><caption>One month, every dollar assigned</caption>
  <tr><th>Category</th><th>Share</th><th>Amount</th></tr>
  <tr><td>Housing</td><td>35.7%</td><td>$1,500</td></tr>
  <tr><td>Food</td><td>13.1%</td><td>$550</td></tr>
  <tr><td>Transport</td><td>7.6%</td><td>$320</td></tr>
  <tr><td>Fun &amp; flexible</td><td>9.0%</td><td>$380</td></tr>
  <tr><td>Savings &amp; goals</td><td>11.9%</td><td>$500</td></tr>
  <tr class="total"><td>Planned total</td><td>77.4%</td><td>$3,250</td></tr>
  <tr class="total"><td>Left over (unassigned)</td><td>22.6%</td><td>$950</td></tr></table>
  <p class="arith">Check: $1,500 + $550 + $320 + $380 + $500 = $3,250 planned. $4,200 − $3,250 = $950 left over. A plan that leaves $950 unassigned is not finished — give that remainder a job too (extra savings or debt), or it will quietly become spending.</p>`,
  mistake: `Budgeting from what you think you spend instead of what you actually spent. Pull three months of real transactions first; most people find a category — usually food, delivery, or subscriptions — running 30–50% above their guess. The other classic mistake is budgeting to zero fun: a plan with no room for enjoyment is a plan you will abandon by week two.`,
  try: `Open your last three bank statements. Write down the real monthly total for food, transport, and fun. Then change exactly one number for next month — the one that creates room for your top priority — and automate the transfer for it on payday.`,
  sources: [SOURCES.cfpb],
  tool: { slug: 'dti', label: 'Check your debt-to-income ratio' },
  widget: 'budget'
},
{
  id: 'saving', title: 'Saving vs. investing', category: 'Foundation', accent: '#b89558',
  summary: 'Match the place to the timeline.',
  lede: `Saving and investing are not two levels of the same thing. They are answers to two different questions: “When do I need this money?” and “How much loss can this goal survive?”`,
  def: `Saving prioritizes access and stability: the money is there, in full, when you need it — a savings account, a money-market account, a short-term certificate of deposit. Investing accepts uncertainty in pursuit of long-term growth: stocks, bonds, and funds whose value moves up and down, and can fall.`,
  why: `The wrong container breaks the goal either way. Money invested for a house deposit due in eighteen months can be worth 20% less the month you need it. Money sitting in a savings account for thirty years will almost certainly lose purchasing power to inflation, even while the balance never falls.`,
  example: `<p><b>$10,000 set aside for 10 years.</b> At a steady 4% a year it becomes $14,802. At a hypothetical 6% a year it becomes $17,908.</p>
  <table class="worked"><caption>The same $10,000, two homes, ten years</caption>
  <tr><th>Home</th><th>Return</th><th>After 10 years</th></tr>
  <tr><td>Savings account</td><td>4.0% / year</td><td>$14,802</td></tr>
  <tr><td>Invested (hypothetical)</td><td>6.0% / year</td><td>$17,908</td></tr>
  <tr class="total"><td>Difference</td><td>2.0 points</td><td>$3,106</td></tr></table>
  <p class="arith">Check: $10,000 × 1.04<sup>10</sup> = $14,802.44. $10,000 × 1.06<sup>10</sup> = $17,908.48. The $3,106 gap is real money — but the 6% figure is an average, not a guarantee. In a bad year the invested $10,000 could be $8,000, which is why it only belongs to goals far enough away to wait out bad years.</p>`,
  mistake: `Choosing by return alone. “6% beats 4%” is true on a spreadsheet and irrelevant if you need the money next year. The other mistake is the reverse: keeping thirty-year retirement money in cash because investing feels risky, and quietly losing to inflation for decades.`,
  try: `List every goal you are saving for and write a date next to each. Money needed within about 3 years goes to saving; money needed in 10+ years can be considered for investing; the middle ground is a mix.`,
  sources: [SOURCES.sec, SOURCES.cfpb],
  tool: { slug: 'savings', label: 'Model a savings goal' },
  widget: 'saving'
},
{
  id: 'emergency-fund', title: 'Emergency fund', category: 'Foundation', accent: '#b89558',
  summary: 'Cash reserved for costs you did not plan.',
  lede: `An emergency fund is the difference between a bad month and a bad year. It turns a car repair, a medical bill, or a lost shift into an inconvenience instead of high-interest debt.`,
  def: `An emergency fund is cash set aside — in an accessible savings account, separate from everyday spending — for costs you did not plan: repairs, medical bills, or an interruption to your income. It is sized in months of essential expenses, not months of income, because essentials are what you must keep paying.`,
  why: `Without it, every surprise goes on a credit card, and the surprise then costs the original amount plus months of interest. With it, you absorb the shock and rebuild the fund. The fund also protects your other goals: you do not have to sell investments at a bad moment or raid retirement savings to fix a transmission.`,
  example: `<p>Essential monthly costs: housing $1,800, food $500, transport $350, utilities $250, insurance $400 — <b>$3,300 a month</b>. A four-month target is:</p>
  <table class="worked"><caption>From essentials to a target</caption>
  <tr><th>Item</th><th>Amount</th><th>Amount</th></tr>
  <tr><td>Monthly essentials</td><td></td><td>$3,300</td></tr>
  <tr><td>Target months</td><td>× 4</td><td></td></tr>
  <tr class="total"><td>Target reserve</td><td></td><td>$13,200</td></tr>
  <tr><td>Already saved</td><td></td><td>$3,000</td></tr>
  <tr class="total"><td>Still to save</td><td></td><td>$10,200</td></tr></table>
  <p class="arith">Check: $3,300 × 4 = $13,200. $13,200 − $3,000 = $10,200 to go. At $300 a month, that gap closes in 34 months ($10,200 ÷ $300). Start with a smaller milestone — one month, $3,300 — and the habit is already working before the full target is reached.</p>`,
  mistake: `Counting the full lifestyle instead of essentials, which makes the target look impossibly large and kills motivation — or the reverse, keeping the fund in a checking account where it gets spent on non-emergencies. Streaming subscriptions and takeout are not essentials; the fund is for what you cannot postpone.`,
  try: `List only your essential monthly costs — the ones that do not stop when income does. Multiply by 3. That is your first milestone. Set up an automatic transfer for the day after payday, even if it is $50.`,
  sources: [SOURCES.cfpb],
  tool: { slug: 'emergency', label: 'Size your emergency fund' },
  widget: 'emergency'
},
{
  id: 'credit-utilization', title: 'Credit utilization', category: 'Credit', accent: '#a87578',
  summary: 'How much revolving credit you are using.',
  lede: `Utilization is the simplest number in credit scoring: how much of your available card credit you are using, right now. It changes every month, and you can change it fast.`,
  def: `Credit utilization compares your total revolving balances (usually credit cards) with your total revolving limits: balances ÷ limits. A $1,500 balance across cards with $6,000 of total limits is 25% utilization. It is reported per card and overall, and it can move whenever a balance or a limit changes — including when a card issuer lowers a limit.`,
  why: `High utilization signals to lenders that you are leaning heavily on borrowed money, and it can lower a credit score even if you pay on time every month. The good news is the reverse: unlike a late payment, which lingers for years, utilization has no memory — pay a balance down and the next reported month reflects it.`,
  example: `<p>Two cards: Card A has a $1,000 balance on a $2,000 limit; Card B has a $500 balance on a $4,000 limit.</p>
  <table class="worked"><caption>Utilization, per card and overall</caption>
  <tr><th>Card</th><th>Balance / limit</th><th>Utilization</th></tr>
  <tr><td>Card A</td><td>$1,000 / $2,000</td><td>50.0%</td></tr>
  <tr><td>Card B</td><td>$500 / $4,000</td><td>12.5%</td></tr>
  <tr class="total"><td>Overall</td><td>$1,500 / $6,000</td><td>25.0%</td></tr></table>
  <p class="arith">Check: $1,500 ÷ $6,000 = 0.25, or 25.0%. Paying $900 toward Card A leaves $600 of balances: $600 ÷ $6,000 = 10.0%. Note that Card A alone is at 50% — per-card utilization matters too, so spreading a balance across cards does not hide it.</p>`,
  mistake: `Paying a card down to zero and closing it. Closing the card removes its limit from the calculation, so the same remaining balances suddenly use a bigger share of a smaller total — utilization jumps even though you owe the same amount. Keep old, no-fee cards open unless there is a good reason to close them.`,
  try: `Add up every card balance and every card limit. If utilization is above 30%, make a plan to get it under 30%, then under 10% — and check balances a few days before each statement closes, since that is usually the balance that gets reported.`,
  sources: [SOURCES.cfpb],
  tool: { slug: 'payoff', label: 'Plan a credit-card payoff' },
  widget: 'utilization'
},
{
  id: 'apr', title: 'APR', category: 'Credit', accent: '#a87578',
  summary: 'The annualized price of borrowing.',
  lede: `APR is the price tag on borrowing, expressed as a yearly rate. Two cards that look similar can cost wildly different amounts — the APR is usually why.`,
  def: `APR — annual percentage rate — is the annualized cost of borrowing, including interest and certain fees, expressed as a yearly percentage. For credit cards, interest is generally charged monthly on the balance at APR ÷ 12. A 24.99% APR is about 2.1% a month on whatever balance remains unpaid.`,
  why: `APR is what makes a $2,500 balance cost $52.06 in one month and about $624.75 over a year if it never shrinks. It is also what makes the minimum payment a trap: small payments barely cover the interest, so the balance — and the interest on it — lingers for years. Comparing APRs is the fastest way to compare borrowing costs.`,
  example: `<p>A <b>$2,500 balance at 24.99% APR</b>, unpaid:</p>
  <table class="worked"><caption>One month, and one year, of interest</caption>
  <tr><th>Period</th><th>Calculation</th><th>Interest</th></tr>
  <tr><td>One month</td><td>$2,500 × 24.99% ÷ 12</td><td>$52.06</td></tr>
  <tr><td>Twelve months (balance unchanged)</td><td>$52.06 × 12</td><td>$624.75</td></tr>
  <tr class="total"><td>Interest vs. balance</td><td>$624.75 ÷ $2,500</td><td>25.0%</td></tr></table>
  <p class="arith">Check: $2,500 × 0.2499 ÷ 12 = $52.06 (rounded to two decimals — never a long unrounded float). In reality the balance falls as you pay, so real interest is lower; but if you only pay the minimum, new interest keeps arriving on a balance that barely moves.</p>`,
  mistake: `Shopping by the monthly minimum instead of the APR and the total cost. A low minimum feels affordable and stretches repayment for years. The other mistake is ignoring a 0% introductory APR that ends: the rate that replaces it — often 25% or more — is the rate that matters.`,
  try: `Look up the APR on every card you carry. If one is above 20% and you carry a balance on it, that card is your most expensive debt — pay it first, and pay the statement balance in full on new purchases to avoid interest entirely.`,
  sources: [SOURCES.cfpb],
  tool: { slug: 'payoff', label: 'See your payoff timeline' },
  widget: 'apr'
}
];

LESSONS.push(
{
  id: 'compound-growth', title: 'Compound growth', category: 'Investing', accent: '#66806a',
  summary: 'Growth building on prior growth.',
  lede: `Compounding is the quiet engine of long-term investing: returns earned this year go on to earn returns of their own next year — and every year after. Time is the ingredient you cannot buy back.`,
  def: `Compound growth happens when investment returns are reinvested, so future growth is earned on both your contributions and your earlier returns. Four things are often confused, so keep them separate: <b>contributions</b> are money you put in; <b>investment returns</b> are what the investments earn; <b>compounding</b> is returns earning further returns over time; <b>fees and inflation</b> are the two forces that quietly subtract from the result. Contributions are not growth — they are the seed, not the harvest.`,
  why: `Because growth builds on growth, starting earlier beats contributing more later. The first dollars you invest have the most years to compound, so they do the heaviest lifting. Fees and inflation work the same way in reverse — a small annual fee, compounded over decades, can cost more than years of contributions.`,
  example: `<p><b>$250 a month for 20 years at a hypothetical 6% annual return, compounded monthly:</b></p>
  <table class="worked"><caption>The pieces, kept apart</caption>
  <tr><th>Piece</th><th>How it is counted</th><th>Amount</th></tr>
  <tr><td>Contributions</td><td>$250 × 240 months</td><td>$60,000</td></tr>
  <tr><td>Investment returns</td><td>Balance − contributions</td><td>$55,510</td></tr>
  <tr class="total"><td>Ending balance</td><td></td><td>$115,510</td></tr>
  <tr><td>Fees (0.25% / year)</td><td>roughly, over 20 years</td><td>about −$3,360</td></tr>
  <tr><td>Inflation (2.5% / year)</td><td>$115,510 in today’s dollars</td><td>about $70,500</td></tr></table>
  <p class="arith">Check: $250 × 240 = $60,000 contributed. The balance after 20 years of monthly compounding at 6% is $115,510.22, so returns added $115,510.22 − $60,000 = $55,510.22. In today’s dollars: $115,510 ÷ 1.025<sup>20</sup> ≈ $70,500. The 6% return is hypothetical — real returns vary every year, can be negative, and are never guaranteed.</p>
  <p><b>The early-starter proof.</b> Maya invests $200 a month from age 25 to 35, then stops — $24,000 in total. At 65, at the same hypothetical 6%, she has about <b>$197,395</b>. Leo waits, then invests $200 a month from 35 to 65 — $72,000 in total — and ends with about <b>$200,903</b>. Maya contributed one-third as much and ended nearly equal, because her money had ten extra years to compound. That is the whole lesson in two people.</p>`,
  mistake: `Calling the ending balance “what I made.” Most of a long-term balance is usually contributions plus returns, and the returns only exist if the market cooperates. The other mistake is ignoring fees and inflation: a 6% return with a 1% fee and 2.5% inflation is really about a 2.5% increase in purchasing power.`,
  try: `Use the widget below with your own monthly amount. Then change only the years — start 5 years earlier — and watch how much of the change is time, not money.`,
  sources: [SOURCES.sec],
  tool: { slug: 'growth', label: 'Model compound growth' },
  widget: 'compound'
},
{
  id: 'diversification', title: 'Diversification', category: 'Investing', accent: '#66806a',
  summary: 'Avoid depending on one outcome.',
  lede: `Diversification is the refusal to let one company, one sector, or one country decide your financial future. It cannot remove risk — but it can make a single bad outcome survivable.`,
  def: `Diversification means spreading investments across many companies, sectors, asset types (stocks, bonds), and sometimes geographies, so that no single holding dominates the result. A portfolio of 500 companies can still fall when the whole market falls; what it cannot do is fall 40% because one chief executive made one bad decision.`,
  why: `Individual companies fail, get disrupted, or have terrible years — even good ones. A concentrated portfolio turns one of those events into a catastrophe. A spread portfolio turns the same event into a bad line item. The goal is not to avoid all losses; it is to make sure no single loss can define the outcome.`,
  example: `<p>Two <b>$10,000</b> portfolios. One stock in the concentrated portfolio falls <b>40%</b>. Everything else stays flat.</p>
  <table class="worked"><caption>One stock falls 40%</caption>
  <tr><th>Portfolio</th><th>What falls</th><th>Loss</th></tr>
  <tr><td>Concentrated — one stock</td><td>40% of $10,000</td><td>$4,000</td></tr>
  <tr><td>Spread — ten equal holdings</td><td>40% of one $1,000 slice</td><td>$400</td></tr>
  <tr class="total"><td>Difference</td><td></td><td>$3,600</td></tr></table>
  <p class="arith">Check: 40% × $10,000 = $4,000. 40% × $1,000 = $400. The spread portfolio ends at $9,600; the concentrated one at $6,000. Use the slider below to try other drops — the pattern holds at every size: diversification shrinks the damage from one bad outcome by roughly the number of holdings. It does not protect against everything falling at once.</p>`,
  mistake: `Owning ten funds that all hold the same thing. Diversification is about different risks, not different account statements — five large U.S. stock funds are one bet, not five. Look through every account and check where the same company, sector, or risk shows up more than once.`,
  try: `List your five largest holdings across all accounts. If one company is more than about 10% of your investments, that is concentration — decide deliberately whether you want it, instead of discovering it later.`,
  sources: [SOURCES.sec, SOURCES.finra],
  tool: { slug: 'growth', label: 'Model a diversified portfolio' },
  widget: 'allocation'
},
{
  id: 'index-fund', title: 'Index fund', category: 'Investing', accent: '#66806a',
  summary: 'A fund designed to follow a market index.',
  lede: `An index fund does not try to beat the market. It tries to be the market — holding the same securities, in the same proportions, as an index like the S&P 500, for a small fee.`,
  def: `An index fund is a fund that tracks a market index: it buys the securities in that index, in roughly the index’s weights, and holds them. You get hundreds or thousands of companies in one product. What matters is which index it tracks, how many holdings it has, what its largest positions are, and what it charges — the expense ratio. “Broad” does not mean risk-free: a broad stock index can still fall 20% or more in a bad year.`,
  why: `Most active fund managers, after fees, underperform their index over long periods — and the fees are the reason you can see coming. A fund charging 1.00% a year has to beat its index by a full percentage point every year just to match a fund charging 0.10%. Very few do, for very long. Fees are charged every year on a growing balance, so they compound against you exactly like returns compound for you.`,
  example: `<p><b>$10,000 invested once, 6% gross return, 20 years.</b> The only difference is the annual fee.</p>
  <table class="worked"><caption>The dollar cost of a 0.90% fee gap</caption>
  <tr><th>Fund</th><th>Net return</th><th>After 20 years</th></tr>
  <tr><td>0.10% fee</td><td>5.90% / year</td><td>$31,472</td></tr>
  <tr><td>1.00% fee</td><td>5.00% / year</td><td>$26,533</td></tr>
  <tr class="total"><td>Fees cost you</td><td>0.90 points / year</td><td>$4,939</td></tr></table>
  <p class="arith">Check: $10,000 × 1.059<sup>20</sup> = $31,471.63. $10,000 × 1.05<sup>20</sup> = $26,532.98. Difference: $4,938.65. A 0.90% fee looks tiny; over 20 years it takes nearly $5,000 — about 16% of the low-fee ending balance — from a single $10,000 investment. Returns are hypothetical and before tax.</p>`,
  mistake: `Buying a fund by its name instead of its holdings and fee. “Index” on the label does not guarantee low cost or broad diversification — some index funds track narrow indexes and charge 0.75% or more. Always check the expense ratio, the index, the number of holdings, and the top ten positions before investing.`,
  try: `Look up the expense ratio of every fund you own. Anything above 0.50% deserves a question: what am I getting for this that a fund charging 0.10% does not offer?`,
  sources: [SOURCES.sec, SOURCES.finra],
  tool: { slug: 'growth', label: 'Model growth after fees' },
  widget: 'fees'
},
{
  id: 'inflation', title: 'Inflation', category: 'Economy', accent: '#6e9da8',
  summary: 'Prices rising and purchasing power changing.',
  lede: `Inflation is the slow leak in every long-term plan: the same number of dollars buys less later. A plan that ignores it looks fine on paper and feels poorer in real life.`,
  def: `Inflation is a general rise in prices over time, which means a dollar buys less than it used to. It is usually measured by a price index (in the U.S., the Consumer Price Index) and quoted as an annual rate. A 2.5% inflation rate means prices rise about 2.5% a year — and a dollar’s purchasing power falls by roughly the same.`,
  why: `Because inflation compounds, its damage is back-loaded: 2.5% a year feels like nothing and takes about 21% of purchasing power over ten years, and about 39% over twenty. Any plan that runs for years — retirement, college, a house deposit — is misleading in future dollars unless it is translated into today’s dollars. The number that matters is the real return: your return minus inflation.`,
  example: `<p><b>$10,000 ten years from now</b>, at different inflation rates:</p>
  <table class="worked"><caption>What future dollars are worth today</caption>
  <tr><th>Inflation</th><th>Calculation</th><th>Today’s dollars</th></tr>
  <tr><td>2.5% / year</td><td>$10,000 ÷ 1.025<sup>10</sup></td><td>$7,812</td></tr>
  <tr><td>3.0% / year</td><td>$10,000 ÷ 1.03<sup>10</sup></td><td>$7,441</td></tr>
  <tr class="total"><td>That 0.5-point difference</td><td></td><td>$371</td></tr></table>
  <p class="arith">Check: $10,000 ÷ 1.025<sup>10</sup> = $7,811.98. $10,000 ÷ 1.03<sup>10</sup> = $7,440.94. And $100 today buys what $55.37 buys after 20 years at 3% inflation ($100 ÷ 1.03<sup>20</sup>). Move the slider below and watch the result change — the rate is not fixed, and your plan should work at more than one rate.</p>`,
  mistake: `Treating a salary, a savings balance, or a retirement target as if its number means the same thing in twenty years. A $1,000,000 retirement target at 2.5% inflation is worth about $610,000 in today’s purchasing power after twenty years — the target needs to grow with prices, not stay still.`,
  try: `Take any long-term number in your life — a retirement target, a college fund, a salary goal — and divide it by 1.025 raised to the number of years away. That is the number in today’s dollars. Does it still feel like enough?`,
  sources: [SOURCES.fed],
  tool: { slug: 'growth', label: 'Model growth after inflation' },
  widget: 'inflation'
}
);

LESSONS.push(
{
  id: 'roth-ira', title: 'Roth IRA', category: 'Retirement', accent: '#745f78',
  summary: 'A retirement account funded with after-tax money.',
  lede: `A Roth IRA is a container, not an investment: you put after-tax money in, choose investments inside it, and — if you follow the rules — take it all out tax-free in retirement.`,
  def: `A Roth IRA is an individual retirement account funded with money you have already paid tax on. Qualified withdrawals in retirement — generally after age 59½, with the account open at least five years — are tax-free, including all the growth. Contributions (but not earnings) can generally be withdrawn at any time without tax or penalty, though early withdrawals of earnings have rules and exceptions. Eligibility and annual contribution limits depend on income and change over time.`,
  why: `The tax treatment is the whole point. In a traditional IRA you get a tax break now and pay tax later; in a Roth you pay tax now and never again. Which wins is mostly a bet on your tax rate in retirement versus your tax rate today — not a property of the account itself. A Roth also has no required minimum distributions for the original owner, which matters for estate planning.`,
  example: `<p>Start with <b>$6,000 of pre-tax income</b>, a <b>22% tax rate</b>, and <b>30 years at a hypothetical 6%</b> a year. Two paths, same income:</p>
  <table class="worked"><caption>Roth vs. traditional, same $6,000 of income</caption>
  <tr><th>Path</th><th>Tax paid</th><th>After-tax withdrawal</th></tr>
  <tr><td>Roth — pay 22% now, invest $4,680</td><td>$1,320 now</td><td>$26,880</td></tr>
  <tr><td>Traditional — invest $6,000, pay 22% later</td><td>$7,594 later</td><td>$26,880</td></tr>
  <tr class="total"><td>Difference (rates equal)</td><td></td><td>$0 — a tie</td></tr>
  <tr><td>Traditional, if retirement rate is 12%</td><td>$4,139 later</td><td>$30,326</td></tr></table>
  <p class="arith">Check: $6,000 × (1 − 0.22) = $4,680 into the Roth; $4,680 × 1.06<sup>30</sup> = $26,879.54, tax-free. Traditional: $6,000 × 1.06<sup>30</sup> = $34,460.70, minus 22% tax ($7,581.35) = $26,879.35 — the same, allowing for rounding. At a 12% retirement rate the traditional keeps 88%: $34,460.70 × 0.88 = $30,325.42. The rates decide; change them in the widget below and watch the winner flip.</p>`,
  mistake: `Opening a Roth and leaving the money in cash. The account is a container — the money inside still has to be invested, or it earns nothing and the tax-free growth never happens. The other mistake is assuming the Roth is always better; if your retirement tax rate will be much lower, the traditional account wins.`,
  try: `Check the current Roth IRA income limits and contribution limit on the IRS site, then confirm your money is actually invested inside the account — not sitting in the settlement fund.`,
  sources: [SOURCES.irs, SOURCES.sec],
  tool: { slug: 'retirement', label: 'Model your retirement runway' },
  widget: 'retirement'
},
{
  id: '401k', title: '401(k)', category: 'Retirement', accent: '#745f78',
  summary: 'An employer-sponsored retirement plan.',
  lede: `A 401(k) is the retirement plan most people meet first: it comes through work, contributions come out of your paycheck before you see them, and many employers add free matching money — if you contribute enough to claim it.`,
  def: `A 401(k) is an employer-sponsored retirement plan. You choose a percentage of pay to contribute, pre-tax (traditional) or after-tax (Roth, if offered), and pick investments from the plan’s menu. Many employers match part of your contribution. Annual contribution limits apply, and withdrawals before 59½ generally face tax plus a penalty, with exceptions. Vesting schedules determine when the employer’s contributions fully become yours.`,
  why: `Two features make the 401(k) unusually powerful: the employer match is an instant, guaranteed return on the matched slice — there is no investment that reliably offers 100% — and automatic payroll deductions make saving happen without willpower. Missing the match is the most expensive common mistake in personal finance, because the money is simply never paid.`,
  example: `<p>Salary <b>$65,000</b>. Employer matches <b>100% on the first 4% of pay</b> — the assumption used throughout this lesson and the widget below.</p>
  <table class="worked"><caption>Contributing 2% vs. 4% of pay</caption>
  <tr><th>Your contribution</th><th>You put in</th><th>Employer adds</th><th>Left on the table</th></tr>
  <tr><td>2% of pay</td><td>$1,300 / year</td><td>$1,300 / year</td><td>$1,300 / year</td></tr>
  <tr><td>4% of pay</td><td>$2,600 / year</td><td>$2,600 / year</td><td>$0</td></tr>
  <tr class="total"><td>Raising 2% → 4% costs you</td><td>$1,300 / year</td><td>and gains $1,300</td><td>an instant 100% return</td></tr></table>
  <p class="arith">Check: $65,000 × 0.02 = $1,300; $65,000 × 0.04 = $2,600. At 2%, the employer matches only the 2% you contributed, so $1,300 of match is never paid. Real formulas vary — some match 50% on the first 6%, some cap the dollars — so find your plan’s formula before relying on these numbers.</p>`,
  mistake: `Contributing below the match threshold for years — the most common and most costly 401(k) error. Close behind: never checking the investment menu or the fees, and leaving everything in the default option without knowing what it is. A target-date fund is a reasonable default, but it should be a choice, not an accident.`,
  try: `Find your match formula, your vesting schedule, and your current contribution rate. If you are below the full match, raise your contribution to the match threshold before any other investing — it is the highest guaranteed return available to you.`,
  sources: [SOURCES.irs, SOURCES.sec],
  tool: { slug: 'retirement', label: 'Model your retirement runway' },
  widget: 'match'
},
{
  id: '529-plan', title: '529 plan', category: 'Retirement', accent: '#745f78',
  summary: 'Tax-advantaged education savings.',
  lede: `A 529 plan is a tax-advantaged account for education: money grows without annual tax, and withdrawals for qualified education expenses come out tax-free.`,
  def: `A 529 plan is a state-sponsored, tax-advantaged savings plan for education costs. Contributions are made with after-tax money; investments grow tax-deferred; withdrawals for qualified expenses — college tuition, room and board, books, and in many states K–12 tuition up to a limit — are federally tax-free. Investment options, fees, and state tax benefits vary by plan, and you are not limited to your own state’s plan. Unused funds have rules for other uses, including a limited rollover to a Roth IRA for the beneficiary under recent law.`,
  why: `Education costs arrive on a fixed date — a child turns 18 whether the savings are ready or not — so the account’s value is mostly decided by when saving starts. Eight extra years of compounding can matter more than doubling the monthly amount later. State tax deductions help, but they rarely outweigh a high-fee plan.`,
  example: `<p><b>$200 a month at a hypothetical 6% a year</b>, until age 18:</p>
  <table class="worked"><caption>Starting at birth vs. starting at age 10</caption>
  <tr><th>Start</th><th>You paid in</th><th>Balance at 18</th></tr>
  <tr><td>From birth (18 years)</td><td>$43,200</td><td>$77,471</td></tr>
  <tr><td>From age 10 (8 years)</td><td>$19,200</td><td>$24,566</td></tr>
  <tr class="total"><td>Starting early is worth</td><td>$24,000 more paid in</td><td>$52,905 more at 18</td></tr></table>
  <p class="arith">Check: $200 × 216 months = $43,200; grown at 0.5% a month it becomes $77,470.64. $200 × 96 months = $19,200; grown the same way it becomes $24,565.71. Difference: $52,904.93. The early starter paid in only $24,000 more and ended with about $52,905 more — the extra eight years did most of the work. Returns are hypothetical; a 529 balance can fall.</p>`,
  mistake: `Picking a plan for the state tax deduction without checking its fees, or assuming the money is lost if the child does not go to college. Compare fees first, then the state benefit — and know the rules for non-qualified withdrawals (tax plus a penalty on earnings) and for the limited Roth IRA rollover option before assuming the worst.`,
  try: `Compare your own state’s 529 plan with a well-known low-cost plan on fees and investment options. Then check whether your state offers a deduction or credit, and how much it is actually worth at your tax rate.`,
  sources: [SOURCES.irs, SOURCES.sec],
  tool: { slug: 'savings', label: 'Model a savings goal' },
  widget: 'college'
},
{
  id: 'net-worth', title: 'Net worth', category: 'Foundation', accent: '#b89558',
  summary: 'What you own minus what you owe.',
  lede: `Net worth is a snapshot: everything you own, minus everything you owe, at one moment. It is not a score of your value as a person — it is a dashboard for whether your finances are moving in the right direction.`,
  def: `Net worth = total assets − total debts. Assets are cash, investments, retirement accounts, a home, a car — valued consistently, at what they are worth now. Debts are mortgages, student loans, car loans, and card balances. The number can be negative, especially early in adult life, and that is normal: the direction matters more than the starting point.`,
  why: `Income tells you what flows in; net worth tells you what is accumulating. Two people with the same salary can have very different net worths — one saves and pays down debt, the other spends it all. Tracking net worth on a schedule shows whether assets are growing, debts are shrinking, or both, and it catches quiet problems (a growing card balance, a shrinking savings account) before they become emergencies.`,
  example: `<p>A snapshot:</p>
  <table class="worked"><caption>One household, one moment</caption>
  <tr><th>Item</th><th>Amount</th><th>Amount</th></tr>
  <tr><td>Cash &amp; investments</td><td></td><td>$20,000</td></tr>
  <tr><td>Home &amp; other assets</td><td></td><td>$25,000</td></tr>
  <tr class="total"><td>Total assets</td><td></td><td>$45,000</td></tr>
  <tr><td>Mortgage &amp; loans</td><td></td><td>$15,000</td></tr>
  <tr><td>Cards &amp; other debts</td><td></td><td>$3,000</td></tr>
  <tr class="total"><td>Total debts</td><td></td><td>$18,000</td></tr>
  <tr class="total"><td>Net worth</td><td>$45,000 − $18,000</td><td>$27,000</td></tr></table>
  <p class="arith">Check: $20,000 + $25,000 = $45,000 of assets. $15,000 + $3,000 = $18,000 of debts. $45,000 − $18,000 = $27,000. If the same household pays off the $3,000 card balance next month, net worth rises to $30,000 — paying down debt increases net worth dollar for dollar, exactly like saving does.</p>`,
  mistake: `Counting a home at its purchase price forever, or counting a car at what you paid for it, which inflates the number and hides the trend. Use consistent, honest values — a rough current value, updated the same way each time — and compare the trend, not any single snapshot. The other mistake is checking it daily: net worth moves slowly, and daily noise teaches nothing.`,
  try: `Write down your assets and debts today, using the widget below. Save the numbers somewhere. Update them once a quarter, the same way, and watch the direction over a year.`,
  sources: [SOURCES.cfpb],
  tool: { slug: 'growth', label: 'Grow your net worth' },
  widget: 'networth'
}
);


LESSONS.push(
{
  id: 'hsa', title: 'HSA (Health Savings Account)', category: 'Workplace & health', accent: '#7e969a',
  summary: 'Tax-advantaged savings for eligible medical costs.',
  lede: `An HSA is a savings and investment account built for qualified healthcare expenses—paired only with an HSA-eligible high-deductible health plan (HDHP).`,
  def: `A Health Savings Account (HSA) is a tax-advantaged account funded with pre-tax dollars (or tax-deductible contributions if funded outside payroll). Funds generally roll over from year to year with no “use it or lose it” deadline, can be invested once above a plan’s cash threshold, and can be withdrawn tax-free for qualified medical expenses. Eligibility and annual contribution limits are set by the IRS and change over time.`,
  why: `Unlike a Flexible Spending Account (FSA), an HSA stays with you even if you change jobs or health plans. That makes it useful both for near-term medical bills (like prescriptions, copays, or dental care) and as a long-term health reserve if you keep it funded and invested.`,
  example: `<p>Illustrative example: contributing <b>$1,200 a year</b> ($100/month) into an HSA at an assumed <b>22% federal marginal tax rate</b>:</p>
  <table class="worked"><caption>Tax savings illustration (federal income tax only)</caption>
  <tr><th>Item</th><th>How it is calculated</th><th>Amount</th></tr>
  <tr><td>Annual contribution</td><td>$100 × 12 months</td><td>$1,200</td></tr>
  <tr><td>Estimated federal tax avoided</td><td>$1,200 × 22%</td><td>$264</td></tr>
  <tr class="total"><td>Net out-of-pocket cost</td><td>$1,200 − $264</td><td>$936</td></tr></table>
  <p class="arith">Check: payroll contributions may also avoid Social Security and Medicare taxes in many employer plans; state tax treatment varies (some states tax HSA contributions). Check IRS rules for current-year limits and HDHP eligibility.</p>`,
  mistake: `Assuming any health plan qualifies for an HSA. Only specific IRS-defined high-deductible health plans qualify—and using HSA funds for non-qualified expenses before age 65 generally triggers income tax plus a 20% penalty.`,
  try: `During open enrollment, check whether your health plan is officially marked “HSA-eligible,” note your deductible and out-of-pocket maximum, and check whether your employer adds any seed contribution to the account.`,
  sources: [SOURCES.irs],
  tool: { slug: 'savings', label: 'Model a savings goal' },
  widget: null
},
{
  id: 'fsa', title: 'FSA (Flexible Spending Account)', category: 'Workplace & health', accent: '#7e969a',
  summary: 'Employer account for yearly health or care expenses.',
  lede: `An FSA lets you set aside pre-tax money through your paycheck for predictable, near-term healthcare or dependent-care expenses—usually within a single plan year.`,
  def: `A Flexible Spending Account (FSA) is an employer-sponsored benefit funded through payroll deductions before income and payroll taxes. There are two common types: a Health Care FSA (for eligible medical, dental, and vision costs) and a Dependent Care FSA (for eligible childcare or dependent-care expenses). Most FSAs have a “use it or lose it” rule, though employers may allow either a small carryover amount or a short grace period.`,
  why: `Because money goes in before taxes, an FSA works like a built-in discount on costs you already expect—glasses, prescriptions, copays, or daycare. The trade-off is that over-contributing can mean forfeiting unused dollars at the end of the plan year.`,
  example: `<p>Illustrative example: you expect <b>$800</b> in eligible dental, vision, and copay costs next year and your federal income tax rate is <b>22%</b>:</p>
  <table class="worked"><caption>Paying with after-tax cash vs. an FSA</caption>
  <tr><th>Method</th><th>Pre-tax pay needed</th><th>Federal tax savings</th></tr>
  <tr><td>After-tax checking account</td><td>$1,026 (before 22% federal tax)</td><td>$0</td></tr>
  <tr><td>Pre-tax Health Care FSA</td><td>$800</td><td>$226</td></tr>
  <tr class="total"><td>Estimated savings</td><td></td><td>$226</td></tr></table>
  <p class="arith">Check: $800 ÷ (1 − 0.22) ≈ $1,025.64. Only contribute what you reasonably expect to spend during the plan year, since remaining balances above any employer carryover/grace rule are forfeited.</p>`,
  mistake: `Treating an FSA like a long-term savings account or forgetting your plan’s exact deadline. Check whether your employer offers a grace period (often up to 2½ months) or a limited IRS-capped carryover before choosing your annual election.`,
  try: `Add up last year’s predictable copays, prescriptions, contacts/glasses, and dental visits. Use a conservative estimate if you elect an FSA during open enrollment.`,
  sources: [SOURCES.irs],
  tool: { slug: 'savings', label: 'Model a savings goal' },
  widget: null
}
);

/* ---------- single authoritative state ---------- */
const state = { id: DEFAULT_ID };
const CATEGORIES = ['All', 'Foundation', 'Credit', 'Investing', 'Economy', 'Retirement', 'Workplace & health'];
let activeCategory = 'All';
let searchQuery = '';

function lessonById(id) { return LESSONS.find(l => l.id === id) || null; }
function hashId() {
  const h = (window.location.hash || '').slice(1).split('?')[0];
  return lessonById(h) ? h : null;
}
function escapeHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/* Render EVERYTHING from state.id: H1, document.title, topic selection,
   article heading, article body, screen-reader announcement. */
function renderAll() {
  const lesson = lessonById(state.id) || lessonById(DEFAULT_ID);
  state.id = lesson.id;

  const h1Concept = $('#learn-h1-concept');
  if (h1Concept) h1Concept.textContent = lesson.title;
  document.title = lesson.title + ' — Learn · Financial Literacy';

  const announcer = $('#lesson-announcer');
  if (announcer) announcer.textContent = 'Now reading: ' + lesson.title + ', ' + lesson.category + '.';

  renderBrowser();
  renderArticle(lesson);
}

function renderControls() {
  const el = $('#lesson-controls');
  if (!el) return;
  el.innerHTML = CATEGORIES.map(c =>
    '<button type="button" data-category="' + c + '"' + (c === activeCategory ? ' class="active" aria-pressed="true"' : ' aria-pressed="false"') + '>' + c + '</button>'
  ).join('');
  el.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
    activeCategory = b.dataset.category;
    renderControls();
    renderBrowser();
  }));
}

function renderBrowser() {
  const nav = $('#lesson-browser');
  if (!nav) return;
  const q = searchQuery.trim().toLowerCase();
  const matches = LESSONS.filter(l =>
    (activeCategory === 'All' || l.category === activeCategory) &&
    (l.title + ' ' + l.category + ' ' + l.summary + ' ' + l.id).toLowerCase().includes(q)
  );
  const groups = [];
  matches.forEach(l => {
    let g = groups.find(g => g.category === l.category);
    if (!g) { g = { category: l.category, items: [] }; groups.push(g); }
    g.items.push(l);
  });
  nav.innerHTML = matches.length === 0
    ? '<p class="no-results">No matching topic. Try a different word, or clear the search.</p>'
    : groups.map(g =>
      '<h3 class="lesson-group-label">' + escapeHtml(g.category) + '</h3><div class="topic-row">' +
      g.items.map(l =>
        '<button type="button" data-lesson="' + l.id + '" style="--lesson-accent:' + l.accent + '"' +
        (l.id === state.id ? ' class="active" aria-current="true"' : '') + '>' +
        '<span class="topic-cat">' + escapeHtml(l.category) + '</span>' +
        '<strong>' + escapeHtml(l.title) + '</strong>' +
        '<small>' + escapeHtml(l.summary) + '</small></button>'
      ).join('') + '</div>'
    ).join('');
  nav.querySelectorAll('button[data-lesson]').forEach(b =>
    b.addEventListener('click', () => selectLesson(b.dataset.lesson, { push: true, focus: true, scroll: true }))
  );
}

function renderArticle(lesson) {
  const stage = $('#lesson-stage');
  if (!stage) return;
  const idx = LESSONS.indexOf(lesson);
  const next = LESSONS[(idx + 1) % LESSONS.length];
  const widget = WIDGETS[lesson.widget];
  const sources = lesson.sources.map(s =>
    '<li><a href="' + s[1] + '" target="_blank" rel="noopener">' + escapeHtml(s[0]) + '</a> — ' + escapeHtml(s[1].replace('https://', '')) + '</li>'
  ).join('');
  stage.innerHTML =
    '<div class="lesson-stage-head" style="--lesson-accent:' + lesson.accent + '">' +
    '<span>' + escapeHtml(lesson.category) + ' · Lesson ' + (idx + 1) + ' of ' + LESSONS.length + '</span>' +
    '<h2 id="lesson-heading" tabindex="-1">' + escapeHtml(lesson.title) + '</h2>' +
    '<p>' + escapeHtml(lesson.summary) + '</p>' +
    '<div class="lesson-meta"><span>Category <b>' + escapeHtml(lesson.category) + '</b></span><span>Related tool <b>' + escapeHtml(lesson.tool.label) + '</b></span></div>' +
    '</div>' +
    '<section class="lesson-section"><h3>The idea</h3><p class="lede">' + lesson.lede + '</p></section>' +
    '<section class="lesson-section"><h3>Definition</h3><p>' + lesson.def + '</p></section>' +
    '<section class="lesson-section"><h3>Why it matters</h3><p>' + lesson.why + '</p></section>' +
    '<section class="lesson-section"><h3>Worked example</h3>' + lesson.example + '</section>' +
    (widget
      ? '<section class="lesson-widget" data-widget="' + lesson.widget + '" aria-label="' + escapeHtml(widget.title) + '"><span>' + escapeHtml(widget.title) + '</span><p class="widget-sub">' + escapeHtml(widget.sub) + '</p>' + widget.html + '</section>'
      : '') +
    '<section class="lesson-section"><h3>A common mistake</h3><p>' + lesson.mistake + '</p></section>' +
    '<div class="lesson-action"><span>Try this next</span><p>' + lesson.try + '</p></div>' +
    '<div class="lesson-sources"><h3>Sources &amp; further reading</h3><ul>' + sources + '</ul><p>Educational information only — not personalized financial advice. Contribution limits, tax rules, and rates change; check the source for the current figures.</p></div>' +
    '<div class="lesson-links"><a class="tool-link" href="../tools/#' + lesson.tool.slug + '">' + escapeHtml(lesson.tool.label) + ' →</a>' +
    '<span class="next-wrap"><button type="button" id="lesson-next">Next: ' + escapeHtml(next.title) + ' →</button></span></div>';

  stage.querySelectorAll('.lesson-widget').forEach(w => {
    const def = WIDGETS[w.dataset.widget];
    if (!def) return;
    w.querySelectorAll('input, select').forEach(i => i.addEventListener('input', () => def.calc(w)));
    def.calc(w);
  });
  const nextBtn = stage.querySelector('#lesson-next');
  if (nextBtn) nextBtn.addEventListener('click', () => selectLesson(next.id, { push: true, focus: true, scroll: true }));
}

/* The one way to change the lesson. Every entry point — topic click,
   next button, deep link, back/forward — goes through here. */
function selectLesson(id, opts) {
  const lesson = lessonById(id) || lessonById(DEFAULT_ID);
  const o = Object.assign({ push: true, focus: false, scroll: false }, opts || {});
  const changed = state.id !== lesson.id;
  state.id = lesson.id;
  if (o.push && window.location.hash !== '#' + lesson.id) {
    history.pushState(null, '', '#' + lesson.id);
  }
  renderAll();
  if (o.scroll || o.focus) {
    const heading = $('#lesson-heading');
    const stage = $('#lesson-stage');
    if (stage) stage.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
    if (o.focus && heading) heading.focus({ preventScroll: true });
  }
  return changed;
}

/* Back / forward: the hash changed, so re-render from it. pushState does
   not fire hashchange, so there is no loop. */
window.addEventListener('hashchange', () => {
  const id = hashId();
  if (id && id !== state.id) selectLesson(id, { push: false, focus: false, scroll: false });
});

/* ---------- init ---------- */
renderControls();
const lessonSearchInput = $('#lesson-search');
if (lessonSearchInput) {
  lessonSearchInput.addEventListener('input', e => { searchQuery = e.target.value; renderBrowser(); });
}
const initial = hashId();
if (initial) {
  state.id = initial;
} else if (window.location.hash && window.location.hash !== '#quiz' && window.location.hash !== '#library') {
  /* Unknown hash on load: repair it once, without adding a history entry. */
  history.replaceState(null, '', '#' + DEFAULT_ID);
  state.id = DEFAULT_ID;
}
window.selectLesson = selectLesson;
renderAll();
