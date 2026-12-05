'use strict';
/* ==========================================================================
   Finance Tools — rebuilt Dec 2026
   Pure calculation/formatting functions are defined first and exported for
   Node testing (module.exports guard at the bottom). All DOM work is inside
   initTools(), which only runs when `document` exists.
   ========================================================================== */

/* ---------------- Formatters (leak-free) ---------------- */
// Whole-dollar money, never negative-clamped silently by callers that need a
// sign — use moneySigned for any value that can legitimately go below zero.
function money(n) {
  const v = Math.round(Number(n) || 0);
  return (v < 0 ? '-$' : '$') + Math.abs(v).toLocaleString('en-US');
}
function moneySigned(n) {
  const v = Math.round(Number(n) || 0);
  return (v < 0 ? '-$' : '$') + Math.abs(v).toLocaleString('en-US');
}
// APR / rates: ALWAYS exactly 2 decimals, rounded first — never a float leak
// like 24.989999771118164%.
function fmtApr(n) {
  return (Math.round(Number(n) * 100) / 100).toFixed(2) + '%';
}
// Percentages that are not APRs: 1 decimal.
function fmtPct(n, decimals) {
  const d = decimals === undefined ? 1 : decimals;
  return Number(n).toFixed(d) + '%';
}
function fmtNum(n, decimals) {
  return Number(n).toFixed(decimals === undefined ? 1 : decimals);
}
function fmtDateMonthsAhead(months) {
  const d = new Date();
  d.setMonth(d.getMonth() + Math.max(0, Math.round(months)));
  return d.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
}
function fmtDateMonthsAheadShort(months) {
  const d = new Date();
  d.setMonth(d.getMonth() + Math.max(0, Math.round(months)));
  return d.toLocaleDateString(undefined, { month: 'short', year: 'numeric' });
}

/* ---------------- Chart helpers ---------------- */
// Five evenly spaced ticks: 0, max/4, max/2, 3max/4, max. Labels carry one
// decimal when needed (e.g. max $5,000 -> $0k, $1.2k, $2.5k, $3.8k, $5k),
// so values are never duplicated, skipped, or rounded onto each other
// (the old code rounded $2.5k to $3k). fmtTick does the rounding to 1 decimal.
function niceTicks(max, count) {
  if (!(max > 0) || !isFinite(max)) return [0];
  const ticks = [];
  for (let i = 0; i <= 4; i++) ticks.push(Math.round((max * i / 4) * 100) / 100);
  return ticks;
}
// Round to 1 decimal, halves to even — matches the audit's expected labels
// ($1.2k for $1,250 and $3.8k for $3,750); plain toFixed would give $1.3k.
function roundHalfEven1(x) {
  const scaled = x * 10;
  const f = Math.floor(scaled);
  const diff = scaled - f;
  let r;
  if (diff > 0.5 + 1e-9) r = f + 1;
  else if (diff < 0.5 - 1e-9) r = f;
  else r = (f % 2 === 0) ? f : f + 1;
  return r / 10;
}
function fmtTick(v, useK) {
  if (useK) {
    const k = roundHalfEven1(v / 1000);
    return '$' + (Number.isInteger(k) ? String(k) : k.toFixed(1)) + 'k';
  }
  if (Number.isInteger(v)) return '$' + v.toLocaleString('en-US');
  return '$' + v.toFixed(1);
}
// Down-sample a series to at most `limit` points, always keeping the last.
function sampleSeries(values, limit) {
  const n = values.length;
  if (n <= limit) return values.slice();
  const out = [];
  for (let i = 0; i < limit - 1; i++) out.push(values[Math.floor(i * (n - 1) / (limit - 1))]);
  out.push(values[n - 1]);
  return out;
}
function sampleLabels(labels, limit) {
  return sampleSeries(labels, limit);
}

/* Line chart. series: [{label, color, values, dashed}].
   xLabels: label per (sampled) point. Returns an SVG string. */
function lineChart(series, xLabels, opts) {
  const o = opts || {};
  const sampled = series.map(s => ({ label: s.label, color: s.color, dashed: !!s.dashed, values: sampleSeries(s.values, 61) }));
  const labels = sampleLabels(xLabels, 61);
  const n = Math.max.apply(null, sampled.map(s => s.values.length).concat([1]));
  const all = sampled.reduce((a, s) => a.concat(s.values), []);
  const maxV = Math.max.apply(null, all.concat([1]));
  const ticks = niceTicks(maxV, 5);
  const top = ticks[ticks.length - 1] || 1;
  const W = 760, H = 300, p = { l: 64, r: 20, t: 16, b: 44 };
  const useK = top >= 1000;
  const x = i => p.l + (n <= 1 ? (W - p.l - p.r) / 2 : (i / (n - 1)) * (W - p.l - p.r));
  const y = v => p.t + (1 - v / top) * (H - p.t - p.b);
  let svg = '<svg class="t-chart-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + (o.ariaLabel || 'Projection chart') + '">';
  ticks.forEach(tv => {
    const yy = y(tv);
    svg += '<line x1="' + p.l + '" y1="' + yy.toFixed(1) + '" x2="' + (W - p.r) + '" y2="' + yy.toFixed(1) + '" class="t-chart-grid"/>';
    svg += '<text x="' + (p.l - 10) + '" y="' + (yy + 4).toFixed(1) + '" text-anchor="end" class="t-chart-label">' + fmtTick(tv, useK) + '</text>';
  });
  sampled.forEach(s => {
    const pts = s.values.map((v, i) => x(i).toFixed(1) + ',' + y(v).toFixed(1)).join(' ');
    svg += '<polyline points="' + pts + '" fill="none" stroke="' + s.color + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"' + (s.dashed ? ' stroke-dasharray="7 5"' : '') + '/>';
    s.values.forEach((v, i) => {
      if (i === 0 || i === s.values.length - 1) {
        svg += '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(v).toFixed(1) + '" r="4" fill="' + s.color + '"><title>' + s.label + ': ' + money(v) + '</title></circle>';
      }
    });
  });
  const labelEvery = Math.max(1, Math.ceil(n / 7));
  labels.forEach((lab, i) => {
    if (i % labelEvery === 0 || i === n - 1) {
      svg += '<text x="' + x(i).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" class="t-chart-label">' + lab + '</text>';
    }
  });
  svg += '</svg>';
  return svg;
}

/* Vertical bar chart (used by Debt-to-income). */
function barChart(items, opts) {
  const o = opts || {};
  const maxV = Math.max.apply(null, items.map(i => i.value).concat([1]));
  const ticks = niceTicks(maxV, 5);
  const top = ticks[ticks.length - 1] || 1;
  const W = 760, H = 300, p = { l: 64, r: 20, t: 16, b: 44 };
  const useK = top >= 1000;
  const bw = (W - p.l - p.r) / items.length;
  const y = v => p.t + (1 - v / top) * (H - p.t - p.b);
  let svg = '<svg class="t-chart-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + (o.ariaLabel || 'Monthly debt payments by category') + '">';
  ticks.forEach(tv => {
    const yy = y(tv);
    svg += '<line x1="' + p.l + '" y1="' + yy.toFixed(1) + '" x2="' + (W - p.r) + '" y2="' + yy.toFixed(1) + '" class="t-chart-grid"/>';
    svg += '<text x="' + (p.l - 10) + '" y="' + (yy + 4).toFixed(1) + '" text-anchor="end" class="t-chart-label">' + fmtTick(tv, useK) + '</text>';
  });
  items.forEach((it, i) => {
    const bx = p.l + i * bw + bw * 0.22;
    const bwid = bw * 0.56;
    const by = y(it.value);
    svg += '<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + bwid.toFixed(1) + '" height="' + Math.max(0, (H - p.b - by)).toFixed(1) + '" fill="' + it.color + '"><title>' + it.label + ': ' + money(it.value) + ' per month</title></rect>';
    svg += '<text x="' + (bx + bwid / 2).toFixed(1) + '" y="' + Math.max(14, by - 8).toFixed(1) + '" text-anchor="middle" class="t-chart-label t-chart-value">' + money(it.value) + '</text>';
    svg += '<text x="' + (bx + bwid / 2).toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" class="t-chart-label">' + it.label + '</text>';
  });
  svg += '</svg>';
  return svg;
}

/* ---------------- Field definitions & validation ---------------- */
/* type: 'number' | 'select'. money fields are plain numbers in dollars. */
function num(id, label, value, min, max, opts) {
  const o = opts || {};
  return Object.assign({ id: id, type: 'number', label: label, value: value, min: min, max: max,
    step: o.step || 'any', unit: o.unit || '', slider: o.slider || null, integer: !!o.integer,
    hint: o.hint || '', width: o.width || 'medium' }, o.extra || {});
}
function sel(id, label, value, options, hint) {
  return { id: id, type: 'select', label: label, value: value, options: options, hint: hint || '', width: 'medium' };
}

function validateField(f, raw) {
  if (f.type === 'select') return null;
  if (raw === '' || raw === null || raw === undefined) return 'Enter a value for ' + f.label + '.';
  const n = Number(raw);
  if (!isFinite(n)) return f.label + ' must be a number.';
  if (f.integer && !Number.isInteger(n)) return f.label + ' must be a whole number (no decimals).';
  if (n < f.min) return f.label + ' must be at least ' + f.min + (f.unit ? ' ' + f.unit : '') + ' — it is currently ' + raw + '.';
  if (n > f.max) return f.label + ' must be no more than ' + f.max.toLocaleString('en-US') + (f.unit ? ' ' + f.unit : '') + ' — it is currently ' + raw + '.';
  return null;
}

/* ---------------- Calculators (pure) ---------------- */
const CALC = {
  /* Compound growth. Monthly compounding; contributions rise once a year. */
  growth: function (v) {
    const years = Math.round(v.years);
    const monthlyRate = (v.rate - v.fees) / 100 / 12;
    const inflation = v.inflation / 100;
    let balance = v.start, contributed = v.start, monthly = v.monthly;
    const nominal = [balance], deposits = [contributed], real = [balance];
    for (let y = 1; y <= years; y++) {
      for (let m = 0; m < 12; m++) { balance = balance * (1 + monthlyRate) + monthly; contributed += monthly; }
      monthly *= 1 + v.increase / 100;
      nominal.push(balance); deposits.push(contributed); real.push(balance / Math.pow(1 + inflation, y));
    }
    const growth = balance - contributed;
    const realFinal = real[real.length - 1];
    return {
      headline: money(balance), headlineSub: 'Estimated balance after ' + years + ' year' + (years === 1 ? '' : 's') + ' — nominal dollars',
      note: growth < 0
        ? 'Fees took more than returns added: you put in ' + money(contributed) + ' and the balance is ' + money(balance) + '. The shortfall is ' + moneySigned(growth) + '.'
        : 'Of the ' + money(balance) + ' balance, ' + money(contributed) + ' is money you put in and ' + moneySigned(growth) + ' is growth after fees.',
      stats: [
        ['Total contributed', money(contributed), 'Starting amount plus every monthly contribution.'],
        ['Estimated growth', moneySigned(growth), 'Balance minus contributions. Negative when fees exceed returns.'],
        ['Inflation-adjusted', money(realFinal), 'What the balance would buy in today\u2019s dollars.'],
        ['Effective return', fmtApr(v.rate - v.fees), 'Annual return minus annual fees.']
      ],
      series: [
        { label: 'Balance (nominal)', color: '#6e9da8', values: nominal },
        { label: 'Contributions', color: '#b89558', values: deposits },
        { label: 'Today\u2019s dollars', color: '#a87578', values: real }
      ],
      xLabels: nominal.map((_, i) => 'Yr ' + i),
      chartSummary: 'After ' + years + ' years the balance is ' + money(balance) + ' on ' + money(contributed) + ' contributed, so growth after fees is ' + moneySigned(growth) + '. In today\u2019s dollars that balance is worth ' + money(realFinal) + '.',
      xUnit: 'year'
    };
  },

  /* Credit card payoff. */
  payoff: function (v) {
    const pay = v.payment + v.extra;
    const firstInterest = v.balance * v.apr / 1200;
    if (v.balance <= 0) {
      return {
        headline: '$0', headlineSub: 'No balance to pay off',
        note: 'There is nothing to pay off. Add a balance to model a payoff plan.',
        stats: [['Total paid', '$0', ''], ['Monthly outflow', money(pay), ''], ['Interest cost', '$0', ''], ['Payoff date', 'Already paid off', '']],
        series: [{ label: 'Remaining balance', color: '#a87578', values: [0] }],
        xLabels: ['Now'], chartSummary: 'No balance, so there is nothing to pay off.', xUnit: 'month'
      };
    }
    // Hard stop: payment does not cover first-month interest + new charges.
    if (pay <= firstInterest + v.charges) {
      const minPay = Math.ceil(firstInterest + v.charges + 1);
      return {
        headline: 'Payment too low', headlineSub: 'This payment does not cover the interest',
        alert: 'This payment does not cover the interest. The balance will not be paid off. To start reducing the balance, pay at least ' + money(minPay) + ' per month — that covers about ' + money(firstInterest) + ' of monthly interest' + (v.charges ? ' plus ' + money(v.charges) + ' of new charges' : '') + ' plus $1 of principal.',
        note: 'A ' + money(pay) + ' monthly payment is less than the roughly ' + money(firstInterest) + ' of interest charged in the first month' + (v.charges ? ' plus ' + money(v.charges) + ' of new charges' : '') + '. Each month the balance grows instead of shrinking.',
        stats: [
          ['Total paid', '\u2014', 'Not reached — no payoff to total.'],
          ['Monthly outflow', money(pay), 'Payment plus extra payment.'],
          ['Interest cost', '\u2014', 'Not reached — the balance keeps growing.'],
          ['Payoff date', 'Not reached', '']
        ],
        series: [{ label: 'Remaining balance', color: '#a87578', values: [v.balance] }],
        xLabels: ['Now'], chartSummary: 'The payment of ' + money(pay) + ' does not cover about ' + money(firstInterest) + ' of monthly interest, so the balance never falls.', xUnit: 'month'
      };
    }
    let b = v.balance, m = 0, interest = 0;
    const vals = [b], paid = [0];
    while (b > 0 && m < 600) {
      const i = b * v.apr / 1200;
      interest += i;
      b = Math.max(0, b + i + v.charges - pay);
      m++;
      vals.push(b); paid.push(Math.min(v.balance + interest + v.charges * m, pay * m));
    }
    const notDone = b > 0;
    if (notDone) {
      return {
        headline: 'Not paid off in 50 years', headlineSub: 'Even after 600 payments the balance remains',
        alert: 'This payment is only just above the interest, so the balance shrinks very slowly. After 50 years ' + money(b) + ' would still be owed. A larger payment is needed for a realistic payoff.',
        note: 'After 600 monthly payments the remaining balance would be ' + money(b) + '. The interest charged over those 50 years would be ' + money(interest) + '.',
        stats: [
          ['Total paid', money(pay * 600), '600 payments of ' + money(pay) + '.'],
          ['Monthly outflow', money(pay), 'Payment plus extra payment.'],
          ['Interest in 50 years', money(interest), 'Interest charged over 600 months.'],
          ['Payoff date', 'Not reached', '']
        ],
        series: [
          { label: 'Remaining balance', color: '#a87578', values: vals },
          { label: 'Cumulative paid', color: '#66806a', values: paid }
        ],
        xLabels: vals.map((_, i) => 'Mo ' + i),
        chartSummary: 'After 600 months the balance is still ' + money(b) + ', so this is not a realistic payoff plan.', xUnit: 'month'
      };
    }
    const totalPaid = v.balance + interest + v.charges * m;
    return {
      headline: m + ' months', headlineSub: 'Payoff around ' + fmtDateMonthsAhead(m),
      note: money(interest) + ' of estimated interest on a ' + money(v.balance) + ' balance at ' + fmtApr(v.apr) + ' APR, paying ' + money(pay) + ' a month.',
      stats: [
        ['Total paid', money(totalPaid), 'Balance plus interest plus new charges.'],
        ['Monthly outflow', money(pay), 'Payment plus extra payment.'],
        ['Interest cost', money(interest), 'Total interest over the payoff.'],
        ['Payoff date', fmtDateMonthsAheadShort(m), 'If every payment is made on time.']
      ],
      series: [
        { label: 'Remaining balance', color: '#a87578', values: vals },
        { label: 'Cumulative paid', color: '#66806a', values: paid }
      ],
      xLabels: vals.map((_, i) => 'Mo ' + i),
      chartSummary: 'Paying ' + money(pay) + ' a month clears the ' + money(v.balance) + ' balance in ' + m + ' months, with ' + money(interest) + ' of interest.',
      xUnit: 'month'
    };
  },

  /* Savings goal. Final = start + deposits + interest, reconciled exactly. */
  savings: function (v) {
    const goal = v.goal, saved = v.saved, monthly = v.monthly, rate = v.rate / 1200;
    if (saved >= goal) {
      return {
        headline: 'Goal reached', headlineSub: 'You already have ' + money(saved) + ' saved toward a ' + money(goal) + ' goal',
        note: 'Current savings already cover the goal. No monthly contribution is needed.',
        stats: [
          ['Savings goal', money(goal), ''], ['Current savings', money(saved), ''],
          ['Deposits made', '$0', 'No deposits needed.'], ['Interest earned', '$0', ''],
          ['Final balance', money(saved), ''], ['Months to goal', '0', '']
        ],
        series: [
          { label: 'Savings', color: '#66806a', values: [saved] },
          { label: 'Goal', color: '#b89558', values: [goal], dashed: true }
        ],
        xLabels: ['Now'], chartSummary: 'Current savings of ' + money(saved) + ' already meet the ' + money(goal) + ' goal.', xUnit: 'month'
      };
    }
    let b = saved, m = 0;
    const vals = [b], target = [goal];
    while (b < goal && m < 600) {
      b = b * (1 + rate) + monthly;
      m++;
      vals.push(b); target.push(goal);
    }
    const reached = b >= goal;
    // Round once, then derive interest so the displayed figures reconcile
    // exactly: final = start + deposits + interest.
    const finalR = Math.round(b), depositsR = Math.round(monthly * m);
    const interestR = finalR - Math.round(saved) - depositsR;
    // Monthly needed to reach the goal in 12 months (annuity formula).
    let needed12;
    if (rate > 0) {
      const f = (Math.pow(1 + rate, 12) - 1) / rate;
      needed12 = Math.max(0, Math.ceil((goal - saved * Math.pow(1 + rate, 12)) / f));
    } else {
      needed12 = Math.max(0, Math.ceil((goal - saved) / 12));
    }
    return {
      headline: reached ? m + ' months' : 'Not reached in 50 years',
      headlineSub: reached ? 'Goal reached around ' + fmtDateMonthsAhead(m) : 'At this pace the goal is not reached within 600 months',
      note: reached
        ? 'Saving ' + money(monthly) + ' a month reaches ' + money(goal) + ' in ' + m + ' months.'
        : 'Saving ' + money(monthly) + ' a month does not reach ' + money(goal) + ' within 50 years. Raise the monthly amount or extend the goal.',
      stats: [
        ['Savings goal', money(goal), ''],
        ['Deposits made', money(depositsR), money(monthly) + ' a month × ' + m + ' months. Starting balance not included.'],
        ['Interest earned', moneySigned(interestR), 'Final balance minus starting balance minus deposits.'],
        ['Final balance', money(finalR), 'Starting balance + deposits + interest.'],
        ['To reach it in 12 months', money(needed12) + '/mo', 'Monthly amount needed to hit the goal in one year.'],
        ['Months to goal', reached ? String(m) : 'Not reached', '']
      ],
      series: [
        { label: 'Savings', color: '#66806a', values: vals },
        { label: 'Goal', color: '#b89558', values: target, dashed: true }
      ],
      xLabels: vals.map((_, i) => 'Mo ' + i),
      chartSummary: reached
        ? 'Saving ' + money(monthly) + ' a month reaches the ' + money(goal) + ' goal in ' + m + ' months, ending at ' + money(finalR) + '.'
        : 'After 50 years the balance is ' + money(finalR) + ', still short of the ' + money(goal) + ' goal.',
      xUnit: 'month'
    };
  },

  /* Emergency fund — risk factors genuinely change the recommendation. */
  emergency: function (v) {
    const essentials = v.housing + v.utilities + v.food + v.transport + v.insurance;
    const target = essentials * v.months;
    const stabilityAdj = v.stability === 'variable' ? 1 : v.stability === 'irregular' ? 2 : 0;
    const depAdj = v.dependents === 0 ? 0 : v.dependents <= 2 ? 1 : 2;
    const coverAdj = v.coverage === 'none' ? 1 : 0;
    const recommended = Math.min(9, 3 + stabilityAdj + depAdj + coverAdj);
    const gap = Math.max(0, target - v.current);
    const monthsCovered = essentials > 0 ? v.current / essentials : 0;
    const funded = v.current >= target;
    let monthsToTarget = null;
    if (!funded) {
      if (v.monthly > 0) monthsToTarget = Math.ceil(gap / v.monthly);
      else monthsToTarget = Infinity;
    } else monthsToTarget = 0;
    // Chart: reserve balance month by month from current savings, rising by
    // the monthly set-aside; the target is a HORIZONTAL dashed line.
    const horizon = funded ? 0 : (monthsToTarget === Infinity ? 24 : Math.min(monthsToTarget, 60));
    const balSeries = [v.current];
    const tgtSeries = [target];
    for (let i = 1; i <= horizon; i++) {
      balSeries.push(Math.min(target, v.current + v.monthly * i));
      tgtSeries.push(target);
    }
    const recText = recommended === 3
      ? 'With steady income, no dependents counted here, and coverage in place, 3 months is a reasonable starting point.'
      : 'Your answers point to ' + recommended + ' months: ' + (stabilityAdj ? (v.stability === 'variable' ? 'variable income adds 1 month; ' : 'irregular income adds 2 months; ') : '') + (depAdj ? 'dependents add ' + depAdj + ' month' + (depAdj > 1 ? 's' : '') + '; ' : '') + (coverAdj ? 'no insurance coverage adds 1 month.' : 'a larger cushion fits your situation better.');
    return {
      headline: money(target), headlineSub: 'A ' + v.months + '-month reserve based on ' + money(essentials) + ' of monthly essentials',
      note: funded
        ? 'Your current reserve of ' + money(v.current) + ' already covers the ' + v.months + '-month target of ' + money(target) + '.'
        : 'You need ' + money(gap) + ' more to reach the ' + money(target) + ' target. ' + (monthsToTarget === Infinity
            ? 'With no monthly set-aside entered, the gap never closes — add an amount you can set aside each month.'
            : 'Setting aside ' + money(v.monthly) + ' a month closes the gap in about ' + monthsToTarget + ' months.'),
      stats: [
        ['Monthly essentials', money(essentials), 'Housing + utilities + food + transport + insurance & care.'],
        ['Target reserve', money(target), essentials ? money(essentials) + ' × ' + v.months + ' months.' : ''],
        ['Current reserve', money(v.current), ''],
        ['Funding gap', money(gap), funded ? 'Fully funded.' : 'Still to save.'],
        ['Months covered', fmtNum(monthsCovered) + ' mo', 'Current reserve divided by monthly essentials.'],
        ['Recommended months', recommended + ' mo', 'From your risk factors below — a guide, not a rule.']
      ],
      series: [
        { label: 'Your reserve', color: '#66806a', values: balSeries },
        { label: 'Target reserve', color: '#b89558', values: tgtSeries, dashed: true }
      ],
      xLabels: balSeries.map((_, i) => 'Mo ' + i),
      chartSummary: funded
        ? 'Your current reserve of ' + money(v.current) + ' already meets the ' + money(target) + ' target.'
        : 'Setting aside ' + money(v.monthly) + ' a month reaches the ' + money(target) + ' target in about ' + (monthsToTarget === Infinity ? '—' : monthsToTarget + ' months') + '. The target line stays flat at ' + money(target) + ' because the target does not grow — your savings grow toward it.',
      xUnit: 'month',
      extraNote: '3 months covers ' + money(essentials * 3) + ' · 6 months covers ' + money(essentials * 6) + ' · Recommended for you: ' + recommended + ' months covers ' + money(essentials * recommended) + '. ' + recText
    };
  },

  /* Retirement runway. Nominal and real dollars kept separate throughout. */
  retirement: function (v) {
    const years = v.retire - v.age;
    let b = v.balance;
    const nominal = [b], real = [b];
    for (let y = 1; y <= years; y++) {
      b = b * (1 + v.rate / 100) + v.annual;
      nominal.push(b); real.push(b / Math.pow(1 + v.inflation / 100, y));
    }
    const realFinal = real[real.length - 1];
    const wdNomAnnual = b * v.withdrawal / 100;
    const wdRealAnnual = realFinal * v.withdrawal / 100;
    const tax = v.tax || 0;
    const wdAfterTaxAnnual = wdNomAnnual * (1 - tax / 100);
    const contributions = v.balance + v.annual * years;
    // Longevity: simulate retirement withdrawals (growing with inflation),
    // offset by other annual income, balance growing at the return rate.
    let simBal = b, lasted = 0;
    const wr = v.withdrawal / 100, infl = v.inflation / 100, ret = v.rate / 100;
    let w0 = Math.max(0, wdNomAnnual - (v.other || 0));
    if (w0 <= 0) lasted = 60;
    else {
      for (let t = 1; t <= 60; t++) {
        const w = w0 * Math.pow(1 + infl, t - 1);
        simBal = simBal * (1 + ret) - w;
        if (simBal <= 0) { lasted = t - 1; break; }
        lasted = t;
      }
    }
    const lastsText = lasted >= 60 ? 'Beyond the 60 years modelled' : 'About ' + lasted + ' years (until about age ' + (v.retire + lasted) + ')';
    return {
      headline: money(b), headlineSub: 'Projected balance at age ' + v.retire + ' — in future (nominal) dollars',
      note: 'That is ' + money(realFinal) + ' in today\u2019s dollars. The two figures are different on purpose: prices rise, so future dollars buy less.',
      stats: [
        ['Today\u2019s dollars', money(realFinal), 'The same balance, adjusted for ' + fmtPct(v.inflation) + ' annual inflation.'],
        ['First-year withdrawal', money(wdNomAnnual) + '/yr', 'Nominal dollars: ' + fmtPct(v.withdrawal) + ' of the balance at retirement.'],
        ['Withdrawal, today\u2019s $', money(wdRealAnnual) + '/yr', money(wdRealAnnual / 12) + ' a month in today\u2019s dollars.'],
        ['Monthly withdrawal', money(wdNomAnnual / 12) + '/mo', 'Nominal dollars in the first year of retirement.'],
        ['Total contributions', money(contributions), 'Starting balance plus ' + money(v.annual) + ' a year for ' + years + ' years.'],
        ['Money lasts', lastsText, 'Estimate only — depends on returns, inflation, and spending.']
      ],
      series: [
        { label: 'Projected balance (nominal)', color: '#6e9da8', values: nominal },
        { label: 'Today\u2019s dollars', color: '#b89558', values: real }
      ],
      xLabels: nominal.map((_, i) => 'Age ' + (v.age + i)),
      chartSummary: 'At age ' + v.retire + ' the balance is projected at ' + money(b) + ' in future dollars, equal to ' + money(realFinal) + ' in today\u2019s dollars. A ' + fmtPct(v.withdrawal) + ' first-year withdrawal is ' + money(wdNomAnnual) + ' a year (' + money(wdNomAnnual / 12) + ' a month) in future dollars, or ' + money(wdRealAnnual) + ' a year in today\u2019s dollars.',
      xUnit: 'year',
      extraNote: tax > 0
        ? 'After a ' + fmtPct(tax, 0) + ' tax rate, the first-year withdrawal would be about ' + money(wdAfterTaxAnnual) + ' a year (' + money(wdAfterTaxAnnual / 12) + ' a month) in nominal dollars. All figures above are before taxes unless a tax rate is entered.'
        : 'All figures are before taxes. Enter a tax rate above to see an after-tax withdrawal estimate.' + ((v.other || 0) > 0 ? ' Other annual income of ' + money(v.other) + ' is counted in the “money lasts” estimate and adds to the withdrawal for total first-year income of ' + money(wdNomAnnual + v.other) + ' in nominal dollars.' : '')
    };
  },

  /* Debt-to-income. Zero income is an explicit “—”, never 0.0%. */
  dti: function (v) {
    const debts = v.housing + v.cards + v.auto + v.student + v.other;
    const remaining = v.income - debts;
    const items = [
      { label: 'Housing', value: v.housing, color: '#32658a' },
      { label: 'Cards', value: v.cards, color: '#a87578' },
      { label: 'Auto', value: v.auto, color: '#6e9da8' },
      { label: 'Student', value: v.student, color: '#66806a' },
      { label: 'Other', value: v.other, color: '#b89558' }
    ];
    if (!(v.income > 0)) {
      return {
        headline: '\u2014', headlineSub: 'Enter gross monthly income to calculate DTI',
        alert: 'With $0 income and ' + money(debts) + ' of required monthly debt, there is no income left after debt — so a percentage cannot be calculated. Enter your gross monthly income above.',
        note: 'A debt-to-income ratio divides required debt by gross income. Dividing by zero has no meaningful answer, so no percentage is shown.',
        stats: [
          ['Required debt', money(debts), 'All required monthly debt payments.'],
          ['Gross income', money(0), ''],
          ['Income remaining', moneySigned(remaining), 'Income minus required debt. Negative means debts exceed income.'],
          ['Non-housing DTI', '\u2014', 'Needs an income to calculate.']
        ],
        bars: items,
        chartSummary: 'Required monthly debt totals ' + money(debts) + ', but with no income entered no ratio can be calculated.',
        xUnit: 'category'
      };
    }
    const ratio = debts / v.income * 100;
    const nonHousing = (debts - v.housing) / v.income * 100;
    const band = ratio <= 36 ? 'At or below 36% — within a range many lenders treat as generally manageable, though context matters.'
      : ratio <= 43 ? 'Between 36% and 43% — a high share of income is committed to debt; many lenders treat 43% as a reference point.'
      : ratio <= 50 ? 'Between 43% and 50% — most income is committed to debt before living costs.'
      : 'Above 50% — more than half of gross income goes to required debt payments.';
    return {
      headline: fmtPct(ratio), headlineSub: 'Of gross monthly income goes to required debt payments',
      note: band + ' These bands are general lender reference points, not universal rules — lenders weigh credit history, savings, and the type of debt too.',
      stats: [
        ['Required debt', money(debts), 'All required monthly debt payments.'],
        ['Gross income', money(v.income), 'Before taxes.'],
        ['Income remaining', moneySigned(remaining), 'Income minus required debt.'],
        ['Non-housing DTI', fmtPct(nonHousing), 'The same ratio without the housing payment.']
      ],
      bars: items,
      chartSummary: 'Required debt is ' + money(debts) + ' a month against ' + money(v.income) + ' of gross income, a ratio of ' + fmtPct(ratio) + ', leaving ' + moneySigned(remaining) + ' a month.',
      xUnit: 'category'
    };
  }
};

/* ---------------- Tool definitions ---------------- */
const TOOLS = [
  {
    slug: 'growth', group: 'core', category: 'Investing', title: 'Compound growth', eyebrow: 'Investing',
    question: 'If I keep contributing, what could this grow to — and what do fees and inflation take away?',
    description: 'Model contributions, returns, fees, and inflation over time.',
    fields: [
      num('start', 'Starting amount', 1000, 0, 100000000, { unit: '$', width: 'wide' }),
      num('monthly', 'Monthly contribution', 200, 0, 100000, { unit: '$', width: 'wide' }),
      num('rate', 'Annual return', 6, 0, 30, { unit: '%', step: 0.1, slider: { min: 0, max: 15, step: 0.1 }, hint: 'Hypothetical — returns are not guaranteed.' }),
      num('years', 'Years', 10, 1, 50, { unit: 'years', step: 1, integer: true, slider: { min: 1, max: 30, step: 1 } }),
      num('increase', 'Annual contribution increase', 2, 0, 20, { unit: '%', step: 0.1, slider: { min: 0, max: 10, step: 0.1 } }),
      num('fees', 'Annual fees', 0.25, 0, 5, { unit: '%', step: 0.05, slider: { min: 0, max: 2, step: 0.05 }, hint: 'Fees compound against you, just like returns compound for you.' }),
      num('inflation', 'Inflation assumption', 2.5, 0, 20, { unit: '%', step: 0.1, slider: { min: 0, max: 6, step: 0.1 } })
    ],
    learn: { href: '../learn/#compound-growth', label: 'Learn: Compound growth' },
    formula: 'Each month: balance × (1 + (return − fees) ÷ 12) + contribution. Contributions rise once a year by the increase you set. “Today’s dollars” divides the final balance by (1 + inflation) ^ years. Contributions are money you put in — they are not growth. Growth is balance minus contributions, and it can be negative when fees exceed returns.',
    assumptions: ['Returns are hypothetical and not guaranteed.', 'Compounding is monthly; fees are taken monthly at the same rate.', 'Inflation only adjusts the final balance — it does not change contributions.', 'Taxes are not included.'],
    calculate: CALC.growth
  },
  {
    slug: 'payoff', group: 'core', category: 'Credit', title: 'Credit payoff', eyebrow: 'Credit',
    question: 'How long will this balance take to clear — and what is it really costing me?',
    description: 'See how APR, payment size, extra payments, and new charges change the payoff.',
    fields: [
      num('balance', 'Current balance', 2500, 0, 1000000, { unit: '$', width: 'wide' }),
      num('apr', 'APR', 24.99, 0, 100, { unit: '%', step: 0.01, slider: { min: 0, max: 36, step: 0.1 }, hint: 'Shown with exactly 2 decimals.' }),
      num('payment', 'Monthly payment', 150, 0, 100000, { unit: '$', width: 'wide' }),
      num('extra', 'Extra monthly payment', 25, 0, 100000, { unit: '$' }),
      num('charges', 'New monthly charges', 0, 0, 10000, { unit: '$', hint: 'New spending added to the card each month.' })
    ],
    learn: { href: '../learn/#apr', label: 'Learn: APR' },
    formula: 'Each month: interest = balance × APR ÷ 12. New balance = balance + interest + new charges − (payment + extra). If the payment is not larger than the first month’s interest plus new charges, the balance never falls — the tool stops there instead of simulating decades of growth. At 0% APR there is no interest, so the payoff is simply balance ÷ payment. The simulation is capped at 600 months (50 years).',
    assumptions: ['Interest is charged monthly on the balance at the start of the month.', 'Payments and charges are the same every month.', 'No late fees, penalty rates, or balance transfers are included.', 'The payoff date assumes every payment is made on time.'],
    calculate: CALC.payoff
  },
  {
    slug: 'savings', group: 'core', category: 'Saving', title: 'Savings goal', eyebrow: 'Saving',
    question: 'How much do I need to save each month to reach this goal on time?',
    description: 'Turn a target into a monthly plan, with interest doing some of the work.',
    fields: [
      num('goal', 'Savings goal', 5000, 1, 10000000, { unit: '$', width: 'wide' }),
      num('saved', 'Current savings', 1000, 0, 10000000, { unit: '$', width: 'wide' }),
      num('monthly', 'Monthly contribution', 250, 0, 100000, { unit: '$', width: 'wide' }),
      num('rate', 'Savings APY', 4, 0, 20, { unit: '%', step: 0.1, slider: { min: 0, max: 10, step: 0.1 } })
    ],
    learn: { href: '../learn/#saving', label: 'Learn: Saving' },
    formula: 'Each month: balance × (1 + APY ÷ 12) + contribution, until the balance reaches the goal. Deposits made = monthly contribution × months — the starting balance is never counted as a deposit. Interest earned = final balance − starting balance − deposits made, so starting balance + deposits + interest always equals the final balance exactly.',
    assumptions: ['Interest compounds monthly at the APY you enter.', 'Contributions are made at the end of each month.', 'The rate stays the same for the whole period.', 'Taxes and fees are not included.'],
    calculate: CALC.savings
  },
  {
    slug: 'emergency', group: 'core', category: 'Saving', title: 'Emergency fund', eyebrow: 'Saving',
    question: 'How big a reserve do I actually need — and how fast can I build it?',
    description: 'Build a reserve around essential costs, adjusted for your real situation.',
    fields: [
      num('housing', 'Housing', 1800, 0, 100000, { unit: '$', width: 'wide' }),
      num('utilities', 'Utilities', 250, 0, 100000, { unit: '$' }),
      num('food', 'Essential food', 500, 0, 100000, { unit: '$' }),
      num('transport', 'Transport', 350, 0, 100000, { unit: '$' }),
      num('insurance', 'Insurance & care', 400, 0, 100000, { unit: '$' }),
      num('current', 'Current emergency savings', 3000, 0, 10000000, { unit: '$', width: 'wide' }),
      num('monthly', 'Monthly amount you can set aside', 250, 0, 100000, { unit: '$', width: 'wide' }),
      num('months', 'Target months', 4, 1, 12, { unit: 'months', step: 1, integer: true, slider: { min: 1, max: 12, step: 1 }, hint: '0 is not a target — a reserve of 0 months is no reserve.' }),
      sel('stability', 'Income stability', 'steady', [['steady', 'Steady — regular paycheque'], ['variable', 'Variable — income goes up and down'], ['irregular', 'Irregular — freelance, seasonal, or uncertain']], 'Changes the recommended months.'),
      num('dependents', 'Dependents', 0, 0, 10, { step: 1, integer: true, hint: 'People who rely on your income.' }),
      sel('coverage', 'Insurance coverage', 'full', [['full', 'Covered — health & home/renters'], ['partial', 'Partially covered'], ['none', 'No coverage']], 'Changes the recommended months.')
    ],
    learn: { href: '../learn/#emergency-fund', label: 'Learn: Emergency fund' },
    formula: 'Monthly essentials = housing + utilities + food + transport + insurance & care. Target reserve = essentials × target months. Months covered = current reserve ÷ essentials. Recommended months start at 3 and add 1 for variable income (2 for irregular), 1 for 1–2 dependents (2 for 3+), and 1 for no insurance coverage, up to 9. Time to reach the target = funding gap ÷ monthly set-aside.',
    assumptions: ['Only essential costs count — not discretionary spending.', 'The chart ignores interest on the reserve, so the timeline is conservative.', 'The recommended months are a guide from your answers, not personal advice.'],
    calculate: CALC.emergency
  },
  {
    slug: 'retirement', group: 'more', category: 'Retirement', title: 'Retirement runway', eyebrow: 'Retirement',
    question: 'What could I have at retirement — and how far would it go?',
    description: 'Model a future balance and a first-year withdrawal, in future and today’s dollars.',
    fields: [
      num('age', 'Current age', 30, 18, 100, { unit: 'years', step: 1, integer: true, slider: { min: 18, max: 70, step: 1 } }),
      num('retire', 'Retirement age', 67, 19, 100, { unit: 'years', step: 1, integer: true, slider: { min: 40, max: 75, step: 1 }, hint: 'Must be older than your current age.' }),
      num('balance', 'Current balance', 25000, 0, 10000000, { unit: '$', width: 'wide' }),
      num('annual', 'Annual contribution', 8000, 0, 500000, { unit: '$', width: 'wide' }),
      num('rate', 'Annual return', 6, 0, 30, { unit: '%', step: 0.1, slider: { min: 0, max: 12, step: 0.1 }, hint: 'Hypothetical — returns are not guaranteed.' }),
      num('inflation', 'Inflation', 2.5, 0, 20, { unit: '%', step: 0.1, slider: { min: 0, max: 6, step: 0.1 } }),
      num('withdrawal', 'Withdrawal rate', 4, 0, 10, { unit: '%', step: 0.1, slider: { min: 0, max: 10, step: 0.1 }, hint: 'Share of the balance withdrawn in the first year.' }),
      num('tax', 'Tax rate on withdrawals (optional)', 0, 0, 50, { unit: '%', step: 1, integer: true, slider: { min: 0, max: 40, step: 1 }, hint: 'Leave at 0% to see before-tax figures only.' }),
      num('other', 'Other annual income in retirement (optional)', 0, 0, 200000, { unit: '$', hint: 'Social Security or other income, per year.' })
    ],
    learn: { href: '../learn/#roth-ira', label: 'Learn: Roth IRA' },
    learnExtra: { href: '../learn/#401k', label: 'Learn: 401(k)' },
    formula: 'Each year until retirement: balance × (1 + return) + annual contribution. “Today’s dollars” divides the final balance by (1 + inflation) ^ years. First-year withdrawal = balance × withdrawal rate; the same rate applied to the inflation-adjusted balance gives the withdrawal in today’s dollars. “Money lasts” simulates retirement year by year: withdrawals rise with inflation, other income offsets them, and the balance grows at the return rate, for up to 60 years.',
    assumptions: ['All figures are before taxes unless you enter a tax rate.', 'Returns and inflation are steady every year — real markets are not.', 'Contributions are made once a year; employer matches and fees are not included.', 'The “money lasts” figure is a rough estimate, not a promise.'],
    calculate: CALC.retirement,
    crossValidate: function (v) {
      if (v.retire <= v.age) return { field: 'retire', message: 'Retirement age (' + v.retire + ') must be older than current age (' + v.age + ').' };
      return null;
    }
  },
  {
    slug: 'dti', group: 'more', category: 'Cash flow', title: 'Debt-to-income', eyebrow: 'Cash flow',
    question: 'How much of my income is already spoken for by debt?',
    description: 'Compare required monthly debt payments with gross monthly income.',
    fields: [
      num('income', 'Gross monthly income', 6500, 0, 1000000, { unit: '$', width: 'wide', hint: 'Before taxes. Enter 0 only if you currently have no income.' }),
      num('housing', 'Housing payment', 1800, 0, 1000000, { unit: '$', width: 'wide' }),
      num('cards', 'Card minimums', 150, 0, 100000, { unit: '$' }),
      num('auto', 'Auto loans', 425, 0, 100000, { unit: '$' }),
      num('student', 'Student loans', 250, 0, 100000, { unit: '$' }),
      num('other', 'Other required debt', 0, 0, 100000, { unit: '$' })
    ],
    learn: { href: '../learn/#credit-utilization', label: 'Learn: Credit utilization' },
    formula: 'DTI = total required monthly debt payments ÷ gross monthly income × 100. Income remaining = gross income − required debt (shown with a minus sign when debts exceed income). Non-housing DTI is the same calculation without the housing payment. With $0 income no ratio exists, so the result is shown as “—”.',
    assumptions: ['Only required minimum payments count — not extra payments or discretionary spending.', 'Income is gross (before tax), because that is how lenders usually measure it.', 'The 36%, 43%, and 50% bands are general lender reference points, not universal rules.'],
    calculate: CALC.dti,
    bands: [
      ['36% and below', 'A range many lenders treat as generally manageable — though savings, credit history, and the type of debt matter too.'],
      ['43%', 'A common reference point for mortgage lending in the US. Above this, borrowing gets harder.'],
      ['50% and above', 'Most gross income is committed to debt before living costs. Lenders usually see this as high.']
    ]
  }
];
const TOOL_BY_SLUG = {};
TOOLS.forEach(t => { TOOL_BY_SLUG[t.slug] = t; });
const DEFAULT_SLUG = 'growth';

/* ---------------- Hash deep links ---------------- */
function parseHash(hash) {
  const raw = (hash || '').replace(/^#/, '');
  if (!raw) return { slug: DEFAULT_SLUG, params: {} };
  const parts = raw.split('?');
  const slug = TOOL_BY_SLUG[parts[0]] ? parts[0] : DEFAULT_SLUG;
  const params = {};
  if (parts[1]) {
    parts[1].split('&').forEach(pair => {
      const kv = pair.split('=');
      if (kv[0]) params[decodeURIComponent(kv[0])] = decodeURIComponent(kv[1] || '');
    });
  }
  return { slug: slug, params: params };
}
function buildHash(slug, values) {
  const q = Object.keys(values).map(k => encodeURIComponent(k) + '=' + encodeURIComponent(values[k])).join('&');
  return '#' + slug + (q ? '?' + q : '');
}

/* ---------------- Summary text (copy / share / print) ---------------- */
function summaryText(tool, values, result) {
  const lines = [tool.title + ' — Financial Literacy tools', 'Result: ' + result.headline + (result.headlineSub ? ' — ' + result.headlineSub : '')];
  result.stats.forEach(s => lines.push(s[0] + ': ' + s[1]));
  if (result.note) lines.push('', result.note);
  if (result.extraNote) lines.push('', result.extraNote);
  lines.push('', 'Inputs: ' + tool.fields.map(f => f.label + ' ' + (f.type === 'select' ? values[f.id] : values[f.id])).join(' · '));
  lines.push('', 'Estimates only — not financial advice. Calculated at abdullah.rayees.org/finance/tools/');
  return lines.join('\n');
}

/* ---------------- DOM rendering (browser only) ---------------- */
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

function fieldHtml(f, overrideValue) {
  const val = overrideValue !== undefined ? overrideValue : f.value;
  const errId = 'err-' + f.id;
  const described = (f.hint ? 'hint-' + f.id + ' ' : '') + errId;
  let control = '';
  if (f.type === 'select') {
    control = '<select id="in-' + f.id + '" data-field="' + f.id + '" aria-describedby="' + described + '">' +
      f.options.map(o => '<option value="' + esc(o[0]) + '"' + (String(val) === o[0] ? ' selected' : '') + '>' + esc(o[1]) + '</option>').join('') + '</select>';
  } else {
    control = '<span class="t-input-shell"><input type="number" id="in-' + f.id + '" data-field="' + f.id + '" value="' + esc(val) + '" min="' + f.min + '" max="' + f.max + '" step="' + f.step + '"' + (f.integer ? ' inputmode="numeric"' : ' inputmode="decimal"') + ' aria-describedby="' + described + '">' + (f.unit ? '<b aria-hidden="true">' + esc(f.unit) + '</b>' : '') + '</span>';
    if (f.slider) {
      control += '<input type="range" class="t-slider" data-slider-for="' + f.id + '" min="' + f.slider.min + '" max="' + f.slider.max + '" step="' + f.slider.step + '" value="' + esc(val) + '" aria-label="' + esc(f.label) + ' slider" tabindex="0">';
    }
  }
  return '<div class="t-field field-' + f.width + '" data-field-wrap="' + f.id + '">' +
    '<label for="in-' + f.id + '">' + esc(f.label) + '</label>' + control +
    (f.hint ? '<p class="t-hint" id="hint-' + f.id + '">' + esc(f.hint) + '</p>' : '') +
    '<p class="t-error" id="' + errId + '" role="alert" hidden></p></div>';
}

let currentSlug = DEFAULT_SLUG;
let currentValues = {};
let currentResult = null;
let currentTool = null;

function renderTool(slug, params) {
  const tool = TOOL_BY_SLUG[slug] || TOOL_BY_SLUG[DEFAULT_SLUG];
  currentSlug = tool.slug;
  currentTool = tool;
  const ws = document.querySelector('#tool-workspace');
  // Tabs (both groups — core and more — share the .t-tabs class)
  document.querySelectorAll('.t-tabs [data-tool]').forEach(btn => {
    const active = btn.dataset.tool === tool.slug;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', active ? 'true' : 'false');
    btn.setAttribute('tabindex', active ? '0' : '-1');
  });
  // Apply hash params over defaults (invalid param values fall back to default
  // and are reported by validation only when the user edits them).
  const values = {};
  tool.fields.forEach(f => {
    let v = f.value;
    if (params && params[f.id] !== undefined && params[f.id] !== '') {
      if (f.type === 'select') { if (f.options.some(o => o[0] === params[f.id])) v = params[f.id]; }
      else if (isFinite(Number(params[f.id]))) v = Number(params[f.id]);
    }
    values[f.id] = v;
  });
  currentValues = values;

  let html = '<div class="t-panel" role="tabpanel" id="panel-' + tool.slug + '" aria-labelledby="tab-' + tool.slug + '">';
  html += '<div class="t-heading"><span class="t-eyebrow">' + esc(tool.eyebrow) + '</span><h2>' + esc(tool.title) + '</h2>' +
    '<p class="t-question">' + esc(tool.question) + '</p><p class="t-desc">' + esc(tool.description) + '</p></div>';
  html += '<form class="t-form" id="tool-form" novalidate><fieldset><legend class="sr-only">Assumptions for ' + esc(tool.title) + '</legend>' +
    tool.fields.map(f => fieldHtml(f, values[f.id])).join('') +
    '<div class="t-form-actions"><button type="button" class="t-btn t-btn-quiet" id="reset-defaults">Reset to defaults</button></div>' +
    '</fieldset></form>';
  html += '<div class="t-errors-banner" id="errors-banner" role="alert" hidden></div>';
  html += '<section class="t-result" aria-live="polite" aria-label="Result">';
  html += '<div class="t-alert" id="result-alert" hidden></div>';
  html += '<span class="t-result-label">Result</span><strong class="t-headline" id="tool-value"></strong><p class="t-headline-sub" id="tool-sub"></p><p class="t-note" id="tool-note"></p>';
  html += '<dl class="t-stats" id="tool-stats"></dl>';
  html += '<div class="t-chart-block"><div class="t-chart-head"><h3>Projection</h3><div class="t-legend" id="chart-legend"></div></div><div id="detail-chart"></div><p class="t-chart-summary" id="chart-summary"></p></div>';
  html += '<p class="t-extra-note" id="extra-note" hidden></p>';
  if (tool.bands) {
    html += '<div class="t-bands"><h3>Reference bands</h3><dl>' + tool.bands.map(b => '<div><dt>' + esc(b[0]) + '</dt><dd>' + esc(b[1]) + '</dd></div>').join('') + '</dl></div>';
  }
  html += '<details class="t-formula"><summary>How this is calculated</summary><p>' + esc(tool.formula) + '</p></details>';
  html += '<div class="t-assumptions"><h3>Assumptions</h3><ul>' + tool.assumptions.map(a => '<li>' + esc(a) + '</li>').join('') + '</ul></div>';
  html += '<p class="t-learn-link"><a href="' + esc(tool.learn.href) + '">' + esc(tool.learn.label) + ' &rarr;</a>' +
    (tool.learnExtra ? ' <a href="' + esc(tool.learnExtra.href) + '">' + esc(tool.learnExtra.label) + ' &rarr;</a>' : '') + '</p>';
  html += '<div class="t-actions"><button type="button" class="t-btn" id="btn-print">Print result</button>' +
    '<button type="button" class="t-btn" id="btn-copy">Copy result</button>' +
    '<button type="button" class="t-btn" id="btn-share">Share result</button>' +
    '<span class="t-action-status" id="action-status" role="status" aria-live="polite"></span></div>';
  html += '<p class="t-disclaimer">Estimates only, based on the assumptions you enter. Not financial, investment, tax, or legal advice, and not a guarantee of any outcome.</p>';
  html += '</section></div>';
  ws.innerHTML = html;

  bindForm(tool);
  update(tool);
  document.querySelector('#reset-defaults').addEventListener('click', () => {
    tool.fields.forEach(f => {
      const input = document.querySelector('[data-field="' + f.id + '"]');
      if (input) { input.value = f.value; input.dispatchEvent(new Event('input', { bubbles: true })); }
      const slider = document.querySelector('[data-slider-for="' + f.id + '"]');
      if (slider) slider.value = f.value;
    });
    update(tool);
    setStatus('Reset to defaults.');
  });
  document.querySelector('#btn-print').addEventListener('click', () => window.print());
  document.querySelector('#btn-copy').addEventListener('click', () => copyResult());
  document.querySelector('#btn-share').addEventListener('click', () => shareResult());
}

function setStatus(msg) {
  const el = document.querySelector('#action-status');
  if (el) el.textContent = msg;
}

function readValues(tool) {
  const values = {}, raws = {}, errors = {};
  tool.fields.forEach(f => {
    const input = document.querySelector('[data-field="' + f.id + '"]');
    const raw = input ? input.value : '';
    raws[f.id] = raw;
    if (f.type === 'select') { values[f.id] = raw; return; }
    const err = validateField(f, raw);
    if (err) errors[f.id] = err;
    else values[f.id] = Number(raw);
  });
  if (tool.crossValidate && !Object.keys(errors).length) {
    const cross = tool.crossValidate(values);
    if (cross) errors[cross.field] = cross.message;
  }
  return { values: values, raws: raws, errors: errors };
}

function update(tool, skipHash) {
  const read = readValues(tool);
  const banner = document.querySelector('#errors-banner');
  // Show / clear per-field errors; never silently change the user's input.
  tool.fields.forEach(f => {
    const errEl = document.querySelector('#err-' + f.id);
    const input = document.querySelector('[data-field="' + f.id + '"]');
    const wrap = document.querySelector('[data-field-wrap="' + f.id + '"]');
    if (!errEl) return;
    if (read.errors[f.id]) {
      errEl.textContent = read.errors[f.id];
      errEl.hidden = false;
      if (input) input.setAttribute('aria-invalid', 'true');
      if (wrap) wrap.classList.add('has-error');
    } else {
      errEl.textContent = '';
      errEl.hidden = true;
      if (input) input.removeAttribute('aria-invalid');
      if (wrap) wrap.classList.remove('has-error');
    }
  });
  const errKeys = Object.keys(read.errors);
  if (errKeys.length) {
    banner.hidden = false;
    banner.innerHTML = '<strong>Check ' + errKeys.length + ' field' + (errKeys.length === 1 ? '' : 's') + ':</strong> ' +
      errKeys.map(k => esc(read.errors[k])).join(' ');
    document.querySelector('#tool-value').textContent = '\u2014';
    document.querySelector('#tool-sub').textContent = 'Fix the fields above to see a result.';
    document.querySelector('#tool-note').textContent = '';
    document.querySelector('#tool-stats').innerHTML = '';
    document.querySelector('#detail-chart').innerHTML = '';
    document.querySelector('#chart-legend').innerHTML = '';
    document.querySelector('#chart-summary').textContent = '';
    const alertEl = document.querySelector('#result-alert');
    alertEl.hidden = true; alertEl.textContent = '';
    currentResult = null;
    return;
  }
  banner.hidden = true; banner.textContent = '';
  currentValues = read.values;
  const result = tool.calculate(read.values);
  currentResult = result;
  document.querySelector('#tool-value').textContent = result.headline;
  document.querySelector('#tool-sub').textContent = result.headlineSub || '';
  document.querySelector('#tool-note').textContent = result.note || '';
  const alertEl = document.querySelector('#result-alert');
  if (result.alert) { alertEl.hidden = false; alertEl.textContent = result.alert; }
  else { alertEl.hidden = true; alertEl.textContent = ''; }
  document.querySelector('#tool-stats').innerHTML = result.stats.map(s =>
    '<div><dt>' + esc(s[0]) + '</dt><dd>' + esc(s[1]) + '</dd>' + (s[2] ? '<dd class="t-stat-note">' + esc(s[2]) + '</dd>' : '') + '</div>').join('');
  const legendEl = document.querySelector('#chart-legend');
  const chartEl = document.querySelector('#detail-chart');
  if (result.bars) {
    legendEl.innerHTML = '';
    chartEl.innerHTML = barChart(result.bars, { ariaLabel: 'Required monthly debt payments by category' });
  } else if (result.series) {
    legendEl.innerHTML = result.series.map(s => '<span><i style="background:' + s.color + '"></i>' + esc(s.label) + '</span>').join('');
    chartEl.innerHTML = lineChart(result.series, result.xLabels || [], { ariaLabel: tool.title + ' projection chart' });
  }
  document.querySelector('#chart-summary').textContent = result.chartSummary || '';
  const extraEl = document.querySelector('#extra-note');
  if (result.extraNote) { extraEl.hidden = false; extraEl.textContent = result.extraNote; }
  else { extraEl.hidden = true; extraEl.textContent = ''; }
  if (!skipHash) {
    try { history.replaceState(null, '', buildHash(tool.slug, read.values)); } catch (e) { /* file:// or old browser */ }
  }
}

function bindForm(tool) {
  const form = document.querySelector('#tool-form');
  form.addEventListener('submit', e => e.preventDefault());
  tool.fields.forEach(f => {
    const input = document.querySelector('[data-field="' + f.id + '"]');
    if (!input) return;
    input.addEventListener('input', () => {
      const slider = document.querySelector('[data-slider-for="' + f.id + '"]');
      if (slider && isFinite(Number(input.value))) slider.value = input.value;
      update(tool);
    });
    input.addEventListener('change', () => update(tool));
    const slider = document.querySelector('[data-slider-for="' + f.id + '"]');
    if (slider) {
      slider.addEventListener('input', () => {
        input.value = slider.value;
        update(tool);
      });
    }
  });
}

function copyResult() {
  if (!currentResult || !currentTool) { setStatus('Nothing to copy yet.'); return; }
  const text = summaryText(currentTool, currentValues, currentResult);
  const done = () => setStatus('Result copied to clipboard.');
  const fallback = () => {
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', '');
    ta.style.position = 'absolute'; ta.style.left = '-9999px';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { setStatus('Copy did not work — select the result text manually.'); }
    document.body.removeChild(ta);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done, fallback);
  } else fallback();
}

function shareResult() {
  if (!currentResult || !currentTool) { setStatus('Nothing to share yet.'); return; }
  const text = summaryText(currentTool, currentValues, currentResult);
  const url = location.href;
  if (navigator.share) {
    navigator.share({ title: currentTool.title + ' — Financial Literacy', text: text, url: url })
      .then(() => setStatus('Shared.'), () => setStatus('Share cancelled.'));
  } else {
    copyResult();
    setStatus('Sharing is not available in this browser — the result and its link were copied instead.');
  }
}

function applyHash() {
  const parsed = parseHash(location.hash);
  renderTool(parsed.slug, parsed.params);
  // Focus the panel heading on hash-driven navigation for keyboard users.
  const h = document.querySelector('.t-panel h2');
  if (h && document.activeElement && document.activeElement.dataset && document.activeElement.dataset.tool) {
    h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true });
  }
}

function initTools() {
  // Tabs: click + arrow-key navigation.
  const tabs = Array.prototype.slice.call(document.querySelectorAll('.t-tabs [data-tool]'));
  tabs.forEach((btn, i) => {
    btn.addEventListener('click', () => {
      try { history.replaceState(null, '', '#' + btn.dataset.tool); } catch (e) {}
      renderTool(btn.dataset.tool, {});
      document.querySelector('.t-panel h2').setAttribute('tabindex', '-1');
      document.querySelector('.t-panel h2').focus({ preventScroll: true });
    });
    btn.addEventListener('keydown', e => {
      let next = null;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (next) { e.preventDefault(); next.focus(); next.click(); }
    });
  });
  window.addEventListener('hashchange', applyHash);
  applyHash();
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initTools);
  else initTools();
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { money: money, moneySigned: moneySigned, fmtApr: fmtApr, fmtPct: fmtPct, fmtNum: fmtNum, niceTicks: niceTicks, fmtTick: fmtTick, sampleSeries: sampleSeries, lineChart: lineChart, barChart: barChart, CALC: CALC, TOOLS: TOOLS, parseHash: parseHash, buildHash: buildHash, validateField: validateField, summaryText: summaryText };
}
