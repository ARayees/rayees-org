/* Decision Lab — a year of everyday money decisions.
 *
 * Transparent model, stated up front on the page:
 *  - Cash, Debt and Stability are each scored 0–100.
 *    Cash 0 = no liquid reserves at all, 100 = a deep cushion.
 *    Debt 0 = no debt at all, 100 = debt at an unmanageable level.
 *    Stability 0 = one shock away from crisis, 100 = highly resilient.
 *  - Decision score = round((Cash + Stability + (100 − Debt)) / 3).
 *    Debt counts inverted, because lower debt is better. Every meter
 *    counts equally, and the score is never hidden or pre-seeded.
 *    Starting meters (65 / 25 / 55) give a starting score of 65.
 *  - Between events, debt accrues interest: if Debt > 0, Debt rises by
 *    max(1, round(4% of Debt)), and Stability falls by 1 (or by 4 when
 *    Debt is above 70 after interest). The step is shown in the timeline
 *    before every event it applies to — never applied silently.
 *  - No point deltas are shown before a choice. Choice buttons carry
 *    only the option name and a one-line description of what it IS.
 *
 * The pure model (EVENTS, buildRun, scoreOf, interestStep, simulateRun)
 * has no DOM dependency, so it can be exercised from node.
 */
'use strict';

var START = { cash: 65, debt: 25, stability: 55 };
var DECISIONS_PER_RUN = 7;
var INTEREST_RATE = 0.04;
var HIGH_DEBT = 70;

function clamp(n) { return Math.max(0, Math.min(100, Math.round(n))); }
function clampState(s) {
  return { cash: clamp(s.cash), debt: clamp(s.debt), stability: clamp(s.stability) };
}

/* Score is the average of the three meter readings, with Debt inverted. */
function scoreOf(s) {
  return clamp((s.cash + s.stability + (100 - s.debt)) / 3);
}

function shuffle(a, rng) {
  var b = a.slice();
  for (var i = b.length - 1; i > 0; i--) {
    var j = Math.floor((rng || Math.random)() * (i + 1));
    var t = b[i]; b[i] = b[j]; b[j] = t;
  }
  return b;
}

function pickInt(rng, min, max, step) {
  var n = Math.floor((rng || Math.random)() * ((max - min) / step + 1));
  return min + n * step;
}

/* ------------------------------------------------------------------ */
/* Event pool. Each build(rng) returns a concrete event for one run.  */
/* A choice carries: label, desc (what the option IS, never its       */
/* outcome), meter deltas, why / short / long / assumption text, and  */
/* a tag used for the decision-pattern summary: 'spend' (uses cash),  */
/* 'borrow' (leans on credit) or 'balanced' (splits / moderate).      */
/* ------------------------------------------------------------------ */

var EVENTS = [
  {
    id: 'car-repair', title: 'The car repair', category: 'Transport',
    learn: 'emergency-fund', tool: 'emergency',
    build: function (rng) {
      var amount = pickInt(rng, 700, 1100, 50);
      var payCash = -Math.round(amount / 40);
      var splitCash = Math.round(payCash / 2);
      var cardDebt = Math.round(amount / 40);
      return {
        copy: 'Your car needs a $' + amount.toLocaleString('en-US') +
          ' repair, and you need the car for work. The garage wants payment this week.',
        choices: [
          { label: 'Pay from savings', tag: 'spend',
            desc: 'Take the full repair cost out of your savings.',
            cash: payCash, debt: 0, stability: 7,
            why: 'Paying cash avoids interest entirely, so the repair costs exactly what the garage charges. The tradeoff is a thinner cushion: the same savings would have absorbed the next surprise.',
            short: 'The car is fixed and no new debt exists.',
            long: 'A smaller cushion means the next unexpected bill is more likely to land on a card.',
            assumption: 'Assumes your savings can absorb this without dropping below one month of essential spending.' },
          { label: 'Put it on the credit card', tag: 'borrow',
            desc: 'Charge the whole repair and pay the card down over time.',
            cash: 0, debt: cardDebt, stability: -8,
            why: 'Cash stays untouched, which feels safer today. But the repair now costs more than the garage charged, because the balance accrues interest between events until it is paid down.',
            short: 'The car is fixed and your savings are intact.',
            long: 'The balance keeps costing you: interest is added before every later event while any debt remains.',
            assumption: 'Assumes a typical card APR near 24% and no lump-sum payoff in the next few months.' },
          { label: 'Split cash and credit', tag: 'balanced',
            desc: 'Pay half from savings and charge the other half.',
            cash: splitCash, debt: Math.round(cardDebt / 2), stability: 2,
            why: 'Splitting limits both risks at once: less interest than charging it all, and more cushion left than paying it all from savings.',
            short: 'The car is fixed with a smaller balance to carry.',
            long: 'A modest balance still accrues interest, but it is small enough to clear quickly.',
            assumption: 'Assumes you can clear the charged half within a month or two.' }
        ]
      };
    }
  },
  {
    id: 'rent-increase', title: 'The rent increase', category: 'Housing',
    learn: 'budget', tool: 'dti',
    build: function () {
      return {
        copy: 'Your landlord raises the rent by $180 a month, starting in six weeks. Your lease renewal is due at the same time.',
        choices: [
          { label: 'Cut flexible spending', tag: 'spend',
            desc: 'Trim dining out, streaming and other flexible spending by $180 a month.',
            cash: 4, debt: 0, stability: 8,
            why: 'Absorbing a recurring cost with a recurring cut keeps the budget balanced, so nothing has to be borrowed and no cushion is spent.',
            short: 'The higher rent fits inside your existing income.',
            long: 'A balanced budget is the most durable fix for a permanent cost increase.',
            assumption: 'Assumes $180 of flexible spending genuinely exists to cut, without cutting essentials.' },
          { label: 'Cover the gap with credit', tag: 'borrow',
            desc: 'Keep spending as it is and let the card absorb the $180 shortfall each month.',
            cash: 0, debt: 22, stability: -12,
            why: 'Nothing changes today, which is the appeal. But a recurring gap paid with credit is not a one-off expense — it grows every month and accrues interest between events.',
            short: 'Life feels unchanged this month.',
            long: 'A monthly shortfall on credit compounds into a large balance within a year.',
            assumption: 'Assumes the shortfall repeats monthly and no payoff plan is in place.' },
          { label: 'Plan a move', tag: 'balanced',
            desc: 'Start looking for a cheaper place, accepting moving costs and hassle.',
            cash: -7, debt: 0, stability: 4,
            why: 'Moving costs money and stability now, in exchange for lower rent later. It is the only option that can make the higher cost go away rather than absorb it.',
            short: 'You pay search and moving costs and your routine is disrupted.',
            long: 'A cheaper home frees up cash every month for years.',
            assumption: 'Assumes a meaningfully cheaper place exists within a reasonable distance.' }
        ]
      };
    }
  },
  {
    id: 'tax-refund', title: 'The tax refund', category: 'Windfall',
    learn: 'emergency-fund', tool: 'savings',
    build: function () {
      return {
        copy: 'A $1,200 tax refund arrives. Your emergency fund is still below the three-month target, and you carry a card balance.',
        choices: [
          { label: 'Pay down debt', tag: 'spend',
            desc: 'Send the whole refund to your highest-interest card balance.',
            cash: 0, debt: -22, stability: 6,
            why: 'Every dollar of high-interest debt removed also removes the interest it would have generated before later events.',
            short: 'Your balance drops and future interest charges shrink.',
            long: 'Less debt means more of every future paycheck stays yours.',
            assumption: 'Assumes the card APR is high enough that paying it beats holding the cash.' },
          { label: 'Build emergency savings', tag: 'spend',
            desc: 'Deposit the whole refund into your emergency fund.',
            cash: 20, debt: 0, stability: 8,
            why: 'A thicker cushion means the next surprise is paid from savings instead of a card — which is how debt is avoided in the first place.',
            short: 'Your reserves grow noticeably.',
            long: 'A funded emergency account is what keeps one bad month from becoming debt.',
            assumption: 'Assumes your card balance is modest enough that the interest cost of waiting is small.' },
          { label: 'Split debt and savings', tag: 'balanced',
            desc: 'Send half to the card and half to the emergency fund.',
            cash: 10, debt: -11, stability: 10,
            why: 'Both problems improve at once. Neither is solved outright, but you are less exposed on both fronts than if you had picked one.',
            short: 'Debt falls and reserves rise, each by a moderate amount.',
            long: 'Balanced progress on two fronts is often more resilient than fixing one and ignoring the other.',
            assumption: 'Assumes neither the debt nor the emergency fund is in crisis on its own.' }
        ]
      };
    }
  },
  {
    id: 'medical-bill', title: 'The medical bill', category: 'Health',
    learn: 'emergency-fund', tool: 'emergency',
    build: function (rng) {
      var amount = pickInt(rng, 450, 850, 50);
      var payCash = -Math.round(amount / 40);
      var cardDebt = Math.round(amount / 40) - 1;
      return {
        copy: 'An unexpected medical bill totals $' + amount.toLocaleString('en-US') +
          ' after insurance. The clinic offers a payment plan, and the bill is due within 30 days.',
        choices: [
          { label: 'Pay from savings', tag: 'spend',
            desc: 'Pay the bill in full from your savings now.',
            cash: payCash, debt: 0, stability: 6,
            why: 'The bill is resolved with no interest and no ongoing obligation. The cost is a smaller cushion until savings are rebuilt.',
            short: 'The bill is closed and nothing is owed.',
            long: 'No lingering payment means no interest and no monthly drag.',
            assumption: 'Assumes savings can cover the bill without falling below one month of essentials.' },
          { label: 'Take the payment plan', tag: 'balanced',
            desc: 'Spread the bill over several months through the clinic\u2019s plan.',
            cash: -4, debt: 6, stability: 4,
            why: 'A low- or no-cost plan protects your cash flow, but the obligation still sits on your books and a missed payment can add fees.',
            short: 'Cash stays mostly intact and the bill is manageable month to month.',
            long: 'Structured plans work well when they are genuinely low-cost; an expensive plan behaves like card debt.',
            assumption: 'Assumes the clinic plan charges little or no interest.' },
          { label: 'Put it on a card', tag: 'borrow',
            desc: 'Charge the bill and pay the card down later.',
            cash: 0, debt: cardDebt, stability: -9,
            why: 'The fastest option today, and the most expensive over time: a medical bill on a card accrues interest between events just like any other balance.',
            short: 'The bill is paid and cash is untouched.',
            long: 'Interest turns a one-off bill into a balance that outlives the treatment.',
            assumption: 'Assumes a typical card APR near 24% with no prompt payoff.' }
        ]
      };
    }
  },
  {
    id: 'employer-match', title: 'The employer match', category: 'Retirement',
    learn: '401k', tool: 'retirement', anchor: true,
    build: function () {
      return {
        copy: 'Your employer offers a full match on the first 4% of your pay that you contribute to the retirement plan. Every dollar up to that 4% is matched, dollar for dollar.',
        choices: [
          { label: 'Contribute the full 4%', tag: 'balanced',
            desc: 'Contribute 4% of pay and collect the entire employer match.',
            cash: -5, debt: 0, stability: 12,
            why: 'The match is an immediate 100% return on the first 4% — money no other option in this game offers. The cost is a slightly smaller paycheck.',
            short: 'Your take-home pay dips a little.',
            long: 'Matched contributions compound for decades; turning the match down is the most expensive choice here.',
            assumption: 'Assumes you can afford the slightly smaller paycheck without borrowing.' },
          { label: 'Contribute 2%', tag: 'balanced',
            desc: 'Contribute 2% of pay and collect half the available match.',
            cash: -2, debt: 0, stability: 5,
            why: 'You keep more take-home pay now and still build something — but half of the free match is left on the table permanently.',
            short: 'A smaller paycheck dip and some retirement savings.',
            long: 'The unmatched half is gone for good; matches are not paid retroactively.',
            assumption: 'Assumes the smaller paycheck is meaningfully easier to live on.' },
          { label: 'Do not enroll', tag: 'spend',
            desc: 'Skip the plan entirely and keep your full paycheck.',
            cash: 3, debt: 0, stability: -8,
            why: 'More cash today is real and immediate. The cost is invisible: the match you declined and the decades of growth it would have had.',
            short: 'Your paycheck is at its largest.',
            long: 'No match, no compounding head start — the gap widens every year you wait.',
            assumption: 'Assumes the extra take-home pay is needed for essentials, not just preferred.' }
        ]
      };
    }
  },
  {
    id: 'phone', title: 'The broken phone', category: 'Technology',
    learn: 'budget', tool: 'savings',
    build: function () {
      return {
        copy: 'Your phone breaks. A new flagship costs $1,100. A reliable refurbished model costs $420. A repair shop can patch yours for a while.',
        choices: [
          { label: 'Buy refurbished with cash', tag: 'spend',
            desc: 'Buy the $420 refurbished phone outright.',
            cash: -11, debt: 0, stability: 7,
            why: 'You get a working phone for less than half the flagship price, with no financing and no monthly payment attached to it.',
            short: 'You have a working phone and no new obligation.',
            long: 'Buying what you need, rather than the newest version, is one of the cheapest habits in this game.',
            assumption: 'Assumes the refurbished phone is genuinely reliable and will last a couple of years.' },
          { label: 'Finance the flagship', tag: 'borrow',
            desc: 'Take the $1,100 flagship on a monthly financing plan.',
            cash: 0, debt: 16, stability: -6,
            why: 'Cash is untouched and the phone is the best available — but a phone becomes a required monthly payment, and the debt accrues interest between events.',
            short: 'A new phone with no cash out of pocket today.',
            long: 'Financed gadgets stack up: each one adds a payment that competes with savings and debt payoff.',
            assumption: 'Assumes the financing carries interest or fees, as most store plans do once a promo ends.' },
          { label: 'Repair it and wait', tag: 'balanced',
            desc: 'Pay for a temporary repair and keep using your current phone.',
            cash: -4, debt: 0, stability: 3,
            why: 'The cheapest path, at the cost of living with an older, patched phone for a few more months.',
            short: 'A working phone for a small repair bill.',
            long: 'Waiting turns a want into a planned purchase instead of an urgent one.',
            assumption: 'Assumes the repair holds and the phone is usable, not failing daily.' }
        ]
      };
    }
  },
  {
    id: 'insurance', title: 'The insurance renewal', category: 'Protection',
    learn: 'emergency-fund', tool: 'dti',
    build: function () {
      return {
        copy: 'Your car insurance rises 22% at renewal. You can shop around, accept it, or cut your coverage to bring the premium back down.',
        choices: [
          { label: 'Compare three quotes', tag: 'balanced',
            desc: 'Spend an evening getting quotes from three other insurers.',
            cash: 2, debt: 0, stability: 8,
            why: 'Shopping around is the rare financial move that costs nothing but time and often lowers a recurring bill for years.',
            short: 'You usually find a cheaper equivalent policy.',
            long: 'A lower recurring premium frees cash every month, permanently.',
            assumption: 'Assumes comparable coverage is available at a lower price, which is common but not guaranteed.' },
          { label: 'Accept the renewal', tag: 'spend',
            desc: 'Pay the higher premium and move on.',
            cash: -5, debt: 0, stability: -2,
            why: 'Convenient and fully covered — but the higher cost stays in your budget every month, quietly crowding out savings.',
            short: 'Nothing changes except a higher bill.',
            long: 'Unchallenged price rises compound across every subscription and policy you hold.',
            assumption: 'Assumes the increase, while annoying, fits inside your budget.' },
          { label: 'Cut coverage sharply', tag: 'spend',
            desc: 'Drop to the legal minimum to bring the premium down.',
            cash: 4, debt: 0, stability: -11,
            why: 'The premium falls immediately, but so does your protection: one accident could now cost far more than years of premiums saved.',
            short: 'A cheaper bill this month.',
            long: 'Thin coverage converts a manageable accident into a financial crisis.',
            assumption: 'Assumes no accident occurs — a gamble, not a plan.' }
        ]
      };
    }
  },
  {
    id: 'side-income', title: 'The weekend project', category: 'Income',
    learn: 'compound-growth', tool: 'growth',
    build: function () {
      return {
        copy: 'A weekend project could earn you $700, but it needs about 18 hours of your time over the next two weekends.',
        choices: [
          { label: 'Take it and save the income', tag: 'balanced',
            desc: 'Do the project and put the $700 straight into savings.',
            cash: 13, debt: 0, stability: 6,
            why: 'Extra income saved is the fastest way to thicken a cushion — but 18 hours is real time, and time spent working is time not resting.',
            short: 'Your reserves grow by a meaningful amount.',
            long: 'Occasional extra income, saved rather than spent, is how cushions get built.',
            assumption: 'Assumes the 18 hours do not crowd out rest or your main job.' },
          { label: 'Take it and pay down debt', tag: 'balanced',
            desc: 'Do the project and send the $700 to your card balance.',
            cash: 2, debt: -13, stability: 9,
            why: 'Sending windfall income at high-interest debt removes both the balance and the future interest it would have generated.',
            short: 'Your balance drops and less interest accrues later.',
            long: 'Debt paid with extra income is debt that never has to be serviced from your paycheck.',
            assumption: 'Assumes you carry a balance expensive enough to beat holding the cash.' },
          { label: 'Decline to protect your time', tag: 'balanced',
            desc: 'Turn the project down and keep your weekends.',
            cash: 0, debt: 0, stability: 3,
            why: 'No money changes hands, but capacity matters: rest and recovery protect your ability to earn and decide well. The tradeoff is real — this is a reasonable choice, not a failure.',
            short: 'Your weekends stay yours.',
            long: 'Protecting time is a legitimate financial choice when burnout would cost more than $700.',
            assumption: 'Assumes your finances are stable enough that $700 is optional, not essential.' }
        ]
      };
    }
  },
  {
    id: 'subscriptions', title: 'The subscription audit', category: 'Spending',
    learn: 'budget', tool: 'dti',
    build: function () {
      return {
        copy: 'You add up your subscriptions and find $95 a month going to services you rarely use.',
        choices: [
          { label: 'Cancel all unused services', tag: 'balanced',
            desc: 'Cancel every subscription you rarely use.',
            cash: 8, debt: 0, stability: 7,
            why: 'A recurring leak fixed once pays you back every month. The cost is giving up services you barely used anyway.',
            short: 'Your monthly margin improves immediately.',
            long: '$95 a month is over $1,100 a year — enough to matter for savings or debt.',
            assumption: 'Assumes you can re-subscribe later if you actually miss one.' },
          { label: 'Keep half of them', tag: 'balanced',
            desc: 'Cancel the ones you never touch and keep the occasional favorites.',
            cash: 4, debt: 0, stability: 3,
            why: 'A middle path: you recover some cash flow while keeping the services you genuinely enjoy. The leak shrinks but does not disappear.',
            short: 'Some monthly margin returns.',
            long: 'Keeping what you use is sustainable; keeping what you forget is not.',
            assumption: 'Assumes the kept services are ones you use at least monthly.' },
          { label: 'Keep everything', tag: 'spend',
            desc: 'Leave all subscriptions running for convenience.',
            cash: 0, debt: 0, stability: -5,
            why: 'Nothing is lost today and everything stays available. The cost is quiet: $95 a month that could have been savings or debt payoff, every month, indefinitely.',
            short: 'No change, no hassle.',
            long: 'Small recurring leaks are how budgets stay tight despite decent income.',
            assumption: 'Assumes the $95 is genuinely affordable and not crowding out savings.' }
        ]
      };
    }
  },
  {
    id: 'laptop', title: 'The laptop for a certification', category: 'Career',
    learn: 'compound-growth', tool: 'growth',
    build: function () {
      return {
        copy: 'A $1,400 laptop would let you study for a certification that could lead to higher-paying work. You do not have the cash on hand today.',
        choices: [
          { label: 'Save for it first', tag: 'balanced',
            desc: 'Set aside money over a few months, then buy the laptop outright.',
            cash: -4, debt: 0, stability: 6,
            why: 'The slowest start, with zero financing cost. The risk is delay: the certification — and the pay rise — starts months later.',
            short: 'No debt, but no laptop yet.',
            long: 'Paying cash for career tools means the future pay rise is not shared with a lender.',
            assumption: 'Assumes the certification timeline can wait a few months without a deadline.' },
          { label: 'Use a 0% plan with a payoff schedule', tag: 'borrow',
            desc: 'Buy now on a 0% plan, with a written schedule to clear it before the offer ends.',
            cash: 0, debt: 9, stability: 5,
            why: 'You start studying now and pay no interest — if the schedule holds. A 0% plan only stays free when it is cleared before the promo ends; after that, the remaining balance is charged at a high APR.',
            short: 'The laptop is yours now, with a clear payoff plan.',
            long: 'Borrowing for an asset that raises income can pay off — the plan is what makes it safe.',
            assumption: 'Assumes you follow the schedule and clear the balance before the promo expires.' },
          { label: 'Put it on a high-APR card', tag: 'borrow',
            desc: 'Charge the laptop to your regular card and pay it down when you can.',
            cash: 0, debt: 22, stability: -10,
            why: 'The fastest start and the most expensive one: at a high APR, the laptop keeps costing you between events until the balance is cleared.',
            short: 'You start studying immediately.',
            long: 'Interest can add hundreds to a $1,400 purchase, eating the very pay rise it was meant to unlock.',
            assumption: 'Assumes no payoff schedule and a typical card APR near 24%.' }
        ]
      };
    }
  },
  {
    id: 'family-request', title: 'The family request', category: 'Family',
    learn: 'emergency-fund', tool: 'emergency',
    build: function () {
      return {
        copy: 'A relative asks to borrow $600. Your own emergency fund is still below target, and they need an answer this week.',
        choices: [
          { label: 'Offer $150 you can afford to gift', tag: 'spend',
            desc: 'Give $150 as a gift, with a clear limit and no expectation of repayment.',
            cash: -5, debt: 0, stability: 6,
            why: 'A clear, affordable limit protects both the relationship and your budget. Treating it as a gift removes the awkwardness of chasing repayment.',
            short: 'You help, and your reserves stay mostly intact.',
            long: 'Boundaries you can afford to keep are what make generosity sustainable.',
            assumption: 'Assumes $150 is genuinely affordable and the relationship can accept a smaller gift.' },
          { label: 'Lend the full $600', tag: 'spend',
            desc: 'Lend the full amount from your emergency fund.',
            cash: -19, debt: 0, stability: -7,
            why: 'Generous and kind — and it leaves your own reserves exposed. If the next surprise arrives before the loan is repaid, it lands on a card.',
            short: 'Your relative is helped in full.',
            long: 'Lending emergency money converts your safety net into someone else\u2019s timing.',
            assumption: 'Assumes the loan will be repaid, eventually — which is never certain.' },
          { label: 'Decline, and help find resources', tag: 'balanced',
            desc: 'Say no to the loan, and help them find assistance or a payment plan.',
            cash: 0, debt: 0, stability: 4,
            why: 'Your cash is protected and you still help — with time and knowledge instead of money. The tradeoff is a harder conversation.',
            short: 'Your reserves are untouched and they get practical help.',
            long: 'Saying no to money while saying yes to help keeps both the budget and the relationship intact.',
            assumption: 'Assumes real alternatives exist for them, and the relationship survives a no.' }
        ]
      };
    }
  },
  {
    id: 'bonus', title: 'The annual bonus', category: 'Windfall',
    learn: 'saving', tool: 'savings', anchor: true,
    build: function (rng) {
      var amount = pickInt(rng, 1500, 2500, 250);
      return {
        copy: 'A $' + amount.toLocaleString('en-US') +
          ' annual bonus arrives. No strings attached — it is yours to allocate.',
        choices: [
          { label: 'Half to debt, half to savings', tag: 'balanced',
            desc: 'Split the bonus evenly between your card balance and your savings.',
            cash: 14, debt: -15, stability: 12,
            why: 'Windfalls are the rare moment when two priorities can improve at once. Debt falls, reserves rise, and nothing is spent on the spot.',
            short: 'Both your balance and your cushion improve.',
            long: 'Allocating windfalls before they are spent is the habit that builds resilience fastest.',
            assumption: 'Assumes both the debt and the emergency fund genuinely need the money.' },
          { label: 'Spend it all', tag: 'spend',
            desc: 'Treat yourself — the whole bonus goes to things you want now.',
            cash: 0, debt: 0, stability: -7,
            why: 'Enjoyment today is real, and a bonus is meant to be enjoyed in part. The cost is that a one-off chance to improve your position disappears completely.',
            short: 'A good month, with nothing to show for it financially.',
            long: 'Windfalls spent in full leave your position exactly where it was.',
            assumption: 'Assumes your debt and savings are already in decent shape.' },
          { label: 'Invest all of it', tag: 'balanced',
            desc: 'Put the entire bonus into a long-term investment account.',
            cash: -4, debt: 0, stability: 7,
            why: 'Long-term assets grow the most from lump sums invested early. The tradeoff: your near-term cushion and your debt are unchanged, so the next surprise still hurts.',
            short: 'Your investments jump forward.',
            long: 'Investing a windfall is powerful — but only once short-term resilience is covered.',
            assumption: 'Assumes your emergency fund and high-interest debt are already handled.' }
        ]
      };
    }
  },
  {
    id: 'utility-spike', title: 'The utility spike', category: 'Home',
    learn: 'budget', tool: 'emergency',
    build: function () {
      return {
        copy: 'A severe-weather month adds $280 to your utility bill. It is a one-off spike, not a permanent rise.',
        choices: [
          { label: 'Pay from a sinking fund', tag: 'spend',
            desc: 'Cover the spike from money you set aside for seasonal bills.',
            cash: -7, debt: 0, stability: 8,
            why: 'This is exactly what a sinking fund is for: a known kind of surprise, absorbed by money already earmarked for it.',
            short: 'The bill is paid and your main savings are untouched.',
            long: 'Planning for seasonal spikes means weather stops being a financial event.',
            assumption: 'Assumes a sinking fund exists — which is the habit this choice rewards.' },
          { label: 'Pay from savings', tag: 'spend',
            desc: 'Pay the bill from your general savings.',
            cash: -10, debt: 0, stability: 3,
            why: 'No debt and no interest — but general savings are your all-purpose cushion, so every surprise that lands there shrinks it.',
            short: 'The bill is paid with no new obligation.',
            long: 'Repeated one-off bills paid from savings quietly erode the cushion.',
            assumption: 'Assumes savings can absorb the spike without dropping below one month of essentials.' },
          { label: 'Carry it on a card', tag: 'borrow',
            desc: 'Charge the $280 and deal with it later.',
            cash: 0, debt: 10, stability: -6,
            why: 'Cash is untouched today, but a one-off bill becomes a balance that accrues interest between events — the most expensive way to pay a utility bill.',
            short: 'The bill is paid and cash is intact.',
            long: 'Small balances charged casually are how card debt accumulates without any single big purchase.',
            assumption: 'Assumes the balance is not cleared promptly.' }
        ]
      };
    }
  },
  {
    id: 'job-uncertainty', title: 'The layoff warning', category: 'Income',
    learn: 'emergency-fund', tool: 'emergency',
    build: function () {
      return {
        copy: 'Your employer announces possible layoffs in 90 days. Nothing is decided yet, but your team is in scope.',
        choices: [
          { label: 'Build cash reserves now', tag: 'balanced',
            desc: 'Pause extra debt payments and stack cash while you still have income.',
            cash: 11, debt: 0, stability: 11,
            why: 'When income itself is uncertain, liquid cash is the most useful thing you can hold: it pays rent whether or not a paycheck arrives.',
            short: 'Your cushion grows while income is still coming in.',
            long: 'Cash buys time, and time is what a job search needs.',
            assumption: 'Assumes layoffs are a real possibility, not a certainty.' },
          { label: 'Pay extra toward low-rate debt', tag: 'spend',
            desc: 'Use spare cash to pay down a low-interest loan faster.',
            cash: -8, debt: -7, stability: 2,
            why: 'Debt falls, which helps in the long run — but the cash is gone, and low-rate debt is cheap to carry compared with having no cash at all during a layoff.',
            short: 'Your loan balance drops.',
            long: 'In a layoff, cash in hand matters more than a slightly smaller low-rate loan.',
            assumption: 'Assumes the debt is genuinely low-rate; high-rate debt would change this answer.' },
          { label: 'Make no changes', tag: 'balanced',
            desc: 'Keep your routine exactly as it is and wait for news.',
            cash: 0, debt: 0, stability: -9,
            why: 'No cost today and no disruption — but 90 days of preparation time is the one thing you cannot get back once the decision is announced.',
            short: 'Life continues unchanged.',
            long: 'Preparation is cheapest before a crisis, and most expensive during one.',
            assumption: 'Assumes the layoff risk is low, or that your cushion is already strong.' }
        ]
      };
    }
  },
  {
    id: 'travel', title: 'The trip invitation', category: 'Lifestyle',
    learn: 'saving', tool: 'savings',
    build: function () {
      return {
        copy: 'Friends invite you on a $1,600 trip next month. It is a trip you would genuinely love — and it is not in your budget.',
        choices: [
          { label: 'Decline and plan a later trip', tag: 'balanced',
            desc: 'Say no this time and start saving for a trip you can afford.',
            cash: 4, debt: 0, stability: 6,
            why: 'Saying no protects every other goal at once. The tradeoff is real — you miss this trip — but a planned trip later costs the same joy without the debt.',
            short: 'Your budget stays intact.',
            long: 'Planned spending is the difference between a trip you remember fondly and one you are still paying for.',
            assumption: 'Assumes the friendship survives a declined invitation.' },
          { label: 'Take a $650 local alternative', tag: 'spend',
            desc: 'Join the group for a shorter, local version of the trip.',
            cash: -11, debt: 0, stability: 4,
            why: 'You participate without the full cost: shared memories for less than half the price, paid from cash rather than credit.',
            short: 'You go, for far less money.',
            long: 'A cheaper version of the experience is often most of the joy at a fraction of the cost.',
            assumption: 'Assumes the local alternative is genuinely satisfying, not a consolation prize.' },
          { label: 'Finance the full trip', tag: 'borrow',
            desc: 'Put the $1,600 trip on a card and pay it off over time.',
            cash: 0, debt: 26, stability: -13,
            why: 'You get the full experience now. The cost keeps arriving after the trip ends: the balance accrues interest between events, so the trip ends up costing far more than $1,600.',
            short: 'A great trip, paid for with future income.',
            long: 'Financed experiences are the most expensive kind — the memories fade while the balance remains.',
            assumption: 'Assumes a typical card APR near 24% and no prompt payoff.' }
        ]
      };
    }
  },
  {
    id: 'credit-card', title: 'Choosing a credit card', category: 'Credit',
    learn: 'apr', tool: 'payoff',
    build: function () {
      return {
        copy: 'You need one everyday card. Three offers are on the table — and the right one depends entirely on how you would actually use it. There is no single correct answer here.',
        choices: [
          { label: 'Everyday card — no annual fee', tag: 'balanced',
            desc: 'No annual fee, 24.99% APR, 1.5% cash back on everything, no intro offer.',
            cash: 0, debt: 3, stability: 5,
            why: 'Simple and cheap to hold: no fee dragging on you each year, and modest rewards. The high APR only bites if you carry a balance — so this card is best for someone who pays in full every month.',
            short: 'A low-cost card that rewards paying in full.',
            long: 'For a pay-in-full user, the fee you never pay matters more than the APR you never trigger.',
            assumption: 'Assumes you pay the balance in full each month, so the 24.99% APR rarely applies.' },
          { label: 'Intro 0% card — $95 annual fee', tag: 'borrow',
            desc: '$95 annual fee, 0% APR for 15 months then 19.99%, $200 bonus after $1,000 spent in 3 months, 2% back on groceries.',
            cash: 4, debt: 8, stability: 2,
            why: 'The bonus and the 0% window are genuinely valuable if you have a large purchase planned and a payoff plan before month 15. The fee and the temptation to carry a balance are the costs — and the bonus only arrives if you spend $1,000 to get it.',
            short: 'A bonus and a year of interest-free borrowing, for a $95 fee.',
            long: 'Intro offers reward a plan; without one, the balance that remains after month 15 is charged at nearly 20%.',
            assumption: 'Assumes a large purchase is planned and the balance is cleared before the intro period ends.' },
          { label: 'Balance-transfer card — no rewards', tag: 'balanced',
            desc: 'No annual fee, 21.99% APR, 0% on balance transfers for 12 months with a 3% transfer fee, no rewards.',
            cash: -3, debt: 2, stability: 7,
            why: 'If you already carry a balance elsewhere, moving it here buys a year without interest — real breathing room. The 3% fee is the price, and it only helps if the transferred balance is actually paid down during the window.',
            short: 'A year of no interest on an existing balance, for a 3% fee.',
            long: 'A transfer is a pause button, not a payoff: the balance still has to be cleared within 12 months.',
            assumption: 'Assumes you carry a balance on another card and will pay it down during the 0% window.' }
        ]
      };
    }
  },
  {
    id: 'payoff-vs-savings', title: 'Pay off the card, or build savings?', category: 'Credit',
    learn: 'credit-utilization', tool: 'payoff',
    build: function () {
      return {
        copy: 'You have $1,500 set aside. You also carry a $1,200 card balance at 24% APR, and your emergency fund is thin. The same dollars cannot do both jobs.',
        choices: [
          { label: 'Pay the card off in full', tag: 'spend',
            desc: 'Use the money to clear the $1,200 balance completely.',
            cash: -18, debt: -22, stability: 6,
            why: 'At 24% APR, the card is the most expensive debt you hold: clearing it stops the interest that would otherwise be added before every later event. The tradeoff is a thinner cushion until savings are rebuilt.',
            short: 'The balance is gone and no more interest accrues on it.',
            long: 'Killing high-interest debt first is usually the highest-return move in personal finance.',
            assumption: 'Assumes the 24% APR makes the card more expensive than the value of holding the cash.' },
          { label: 'Split it: half to the card, half to savings', tag: 'balanced',
            desc: 'Send $750 to the card and $750 to your emergency fund.',
            cash: -9, debt: -11, stability: 8,
            why: 'Both problems improve. The card still accrues some interest, and the cushion is still thin — but neither is exposed, and you are less fragile on both fronts than with either extreme.',
            short: 'Debt falls and reserves rise, each by a moderate amount.',
            long: 'When both debt and savings are weak, a split is often the most resilient choice.',
            assumption: 'Assumes neither the balance nor the emergency fund is in immediate crisis.' },
          { label: 'Pay the minimum and keep the cash', tag: 'borrow',
            desc: 'Pay only the minimum due and hold on to the $1,500.',
            cash: 2, debt: 6, stability: -4,
            why: 'Your cushion stays thick, which feels safe. But the balance keeps accruing interest between events, so the debt quietly grows while the cash sits still.',
            short: 'Cash is untouched and the balance remains.',
            long: 'Holding cash while high-interest debt grows is paying 24% for the comfort of a cushion.',
            assumption: 'Assumes the cash is genuinely needed soon — otherwise the interest cost outweighs the comfort.' }
        ]
      };
    }
  }
];

var ANCHOR_IDS = ['employer-match', 'bonus'];

function buildRun(rng) {
  var byId = {};
  EVENTS.forEach(function (e) { byId[e.id] = e; });
  var anchors = ANCHOR_IDS.map(function (id) { return byId[id]; });
  var rest = shuffle(EVENTS.filter(function (e) { return ANCHOR_IDS.indexOf(e.id) === -1; }), rng);
  var picked = anchors.concat(rest.slice(0, DECISIONS_PER_RUN - anchors.length));
  return shuffle(picked, rng).map(function (def) {
    var built = def.build(rng);
    return {
      id: def.id, title: def.title, category: def.category,
      learn: def.learn, tool: def.tool,
      copy: built.copy,
      choices: shuffle(built.choices, rng)
    };
  });
}

/* Between-events interest. Returns null when no debt, so nothing is shown. */
function interestStep(state) {
  if (state.debt <= 0) return null;
  var interest = Math.max(1, Math.round(state.debt * INTEREST_RATE));
  var stabilityHit = state.debt + interest > HIGH_DEBT ? -4 : -1;
  return { interest: interest, stabilityHit: stabilityHit };
}

function applyInterest(state) {
  var step = interestStep(state);
  if (!step) return null;
  state.debt = clamp(state.debt + step.interest);
  state.stability = clamp(state.stability + step.stabilityHit);
  return step;
}

/* Pure simulation used by the test harness: pick(i, event, state) -> choice index. */
function simulateRun(run, pick) {
  var state = clampState(START);
  var history = [];
  run.forEach(function (event, i) {
    if (i > 0) {
      var step = applyInterest(state);
      history.push({ type: 'interest', beforeEvent: i + 1, step: step, state: clampState(state) });
    }
    var before = clampState(state);
    var choice = event.choices[pick(i, event, clampState(state))];
    state.cash = clamp(state.cash + choice.cash);
    state.debt = clamp(state.debt + choice.debt);
    state.stability = clamp(state.stability + choice.stability);
    history.push({
      type: 'event', index: i, event: event, choice: choice,
      before: before, after: clampState(state), scoreAfter: scoreOf(state)
    });
  });
  return { state: clampState(state), score: scoreOf(state), history: history };
}

var GRADE_BANDS = [
  { min: 80, name: 'Resilient', meaning: 'You can absorb a serious surprise — a lost job, a big repair — without borrowing at high cost. Your cash, debt and stability are working together.' },
  { min: 60, name: 'Steady', meaning: 'Your position holds up to ordinary shocks, but a big one would strain it. One or two weak spots are worth shoring up.' },
  { min: 40, name: 'Stretched', meaning: 'You are getting by, but with little slack. The next surprise is likely to land on a card, and that would make the following months harder.' },
  { min: 0, name: 'Fragile', meaning: 'There is almost no room for error. Cash is thin, debt is heavy, or stability is low — often all three. Rebuilding a cushion comes first.' }
];

function gradeFor(score) {
  for (var i = 0; i < GRADE_BANDS.length; i++) {
    if (score >= GRADE_BANDS[i].min) return GRADE_BANDS[i];
  }
  return GRADE_BANDS[GRADE_BANDS.length - 1];
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    START: START, DECISIONS_PER_RUN: DECISIONS_PER_RUN, EVENTS: EVENTS,
    buildRun: buildRun, scoreOf: scoreOf, clamp: clamp, clampState: clampState,
    interestStep: interestStep, applyInterest: applyInterest,
    simulateRun: simulateRun, gradeFor: gradeFor, GRADE_BANDS: GRADE_BANDS
  };
}

/* ------------------------------------------------------------------ */
/* DOM layer — only runs in the browser.                               */
/* ------------------------------------------------------------------ */
if (typeof document !== 'undefined') {
  var $ = function (s) { return document.querySelector(s); };

  var run = [], index = 0, state = clampState(START);
  var chosen = false, log = [], decisionTags = [];
  var prevState = null;

  function fmtDelta(v) { return (v > 0 ? '+' : '') + v; }

  function meterRow(label, before, after, delta) {
    var cls = delta > 0 ? 'up' : delta < 0 ? 'down' : 'flat';
    var arrow = delta > 0 ? '▲' : delta < 0 ? '▼' : '—';
    return '<li class="delta-' + label.toLowerCase() + '">' +
      '<span>' + label + '</span>' +
      '<strong>' + before + ' → ' + after + '</strong>' +
      '<em class="' + cls + '">' + arrow + ' ' + fmtDelta(delta) + '</em></li>';
  }

  function updateStatus(animateFrom) {
    ['cash', 'debt', 'stability'].forEach(function (k) {
      state[k] = clamp(state[k]);
      var val = $('#' + k + '-value');
      var meter = $('#' + k + '-meter');
      if (val) val.textContent = state[k];
      if (meter) meter.style.width = state[k] + '%';
      if (meter) meter.setAttribute('aria-valuenow', String(state[k]));
    });
    var scoreEl = $('#score-value');
    if (scoreEl) scoreEl.textContent = scoreOf(state);
    var note = $('#score-note');
    if (note) {
      note.textContent = 'Cash ' + state.cash + ' + Stability ' + state.stability +
        ' + freedom from debt ' + (100 - state.debt) + ', averaged — see the formula below.';
    }
  }

  function timelineEntry(html, kind) {
    var li = document.createElement('li');
    li.className = 'timeline-' + (kind || 'event');
    li.innerHTML = html;
    var list = $('#run-timeline');
    if (list) list.appendChild(li);
  }

  function renderProgress() {
    var dots = $('#progress-dots');
    if (!dots) return;
    dots.innerHTML = '';
    run.forEach(function (ev, i) {
      var d = document.createElement('span');
      d.className = 'progress-dot' + (i < index ? ' done' : i === index ? ' current' : '');
      d.textContent = String(i + 1);
      d.setAttribute('aria-label', 'Event ' + (i + 1) + ' of ' + run.length +
        (i < index ? ' — done' : i === index ? ' — current' : ' — upcoming'));
      dots.appendChild(d);
    });
    var label = $('#round-label');
    if (label) label.textContent = 'Event ' + (index + 1) + ' of ' + run.length;
    var bar = $('#progress-fill');
    if (bar) bar.style.width = Math.round((index / run.length) * 100) + '%';
  }

  function renderEvent() {
    chosen = false;
    prevState = clampState(state);
    var event = run[index];
    renderProgress();
    var cat = $('#event-category');
    if (cat) cat.textContent = event.category;
    var title = $('#scenario-title');
    if (title) title.textContent = event.title;
    var copy = $('#scenario-copy');
    if (copy) copy.textContent = event.copy;
    var outcome = $('#sim-outcome');
    if (outcome) { outcome.classList.add('hidden'); outcome.innerHTML = ''; }
    var next = $('#sim-next');
    if (next) next.classList.add('hidden');
    var choicesEl = $('#sim-choices');
    choicesEl.innerHTML = '';
    event.choices.forEach(function (choice) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'sim-choice';
      /* Deliberately no numbers here: only what the option IS. */
      b.innerHTML = '<strong></strong><span></span>';
      b.querySelector('strong').textContent = choice.label;
      b.querySelector('span').textContent = choice.desc;
      b.addEventListener('click', function () { choose(choice, b); });
      choicesEl.appendChild(b);
    });
    if (title) title.focus({ preventScroll: true });
  }

  function choose(choice, button) {
    if (chosen) return;
    chosen = true;
    var event = run[index];
    Array.prototype.forEach.call($('#sim-choices').children, function (b) { b.disabled = true; });
    button.classList.add('selected');
    var before = clampState(state);
    state.cash = clamp(state.cash + choice.cash);
    state.debt = clamp(state.debt + choice.debt);
    state.stability = clamp(state.stability + choice.stability);
    decisionTags.push(choice.tag);
    updateStatus(before);

    var scoreBefore = scoreOf(before);
    var scoreAfter = scoreOf(state);
    var outcome = $('#sim-outcome');
    var alternatives = event.choices.filter(function (c) { return c !== choice; }).map(function (alt) {
      var altState = clampState({
        cash: before.cash + alt.cash,
        debt: before.debt + alt.debt,
        stability: before.stability + alt.stability
      });
      return { choice: alt, state: altState, score: scoreOf(altState) };
    });

    log.push({
      type: 'event', index: index, event: event, choice: choice,
      before: before, after: clampState(state),
      scoreBefore: scoreBefore, scoreAfter: scoreAfter,
      alternatives: alternatives
    });

    timelineEntry(
      '<strong>Event ' + (index + 1) + ' — ' + event.title + '</strong>' +
      '<span>Chose “' + choice.label + '”. Score ' + scoreBefore + ' → ' + scoreAfter + '.</span>',
      'event'
    );

    outcome.innerHTML =
      '<h3>What happened</h3>' +
      '<p class="outcome-choice">You chose <strong>' + choice.label + '</strong>.</p>' +
      '<ul class="meter-changes" aria-label="What changed">' +
        meterRow('Cash', before.cash, state.cash, choice.cash) +
        meterRow('Debt', before.debt, state.debt, choice.debt) +
        meterRow('Stability', before.stability, state.stability, choice.stability) +
      '</ul>' +
      '<p class="outcome-score">Decision score ' + scoreBefore + ' → ' + scoreAfter + '.</p>' +
      '<dl class="outcome-detail">' +
        '<div><dt>Why it changed</dt><dd>' + choice.why + '</dd></div>' +
        '<div><dt>Short term</dt><dd>' + choice.short + '</dd></div>' +
        '<div><dt>Long term</dt><dd>' + choice.long + '</dd></div>' +
        '<div><dt>Assumption behind this result</dt><dd>' + choice.assumption + '</dd></div>' +
      '</dl>' +
      '<div class="alternatives"><h4>Paths you did not take</h4><ul>' +
        alternatives.map(function (a) {
          return '<li><strong>' + a.choice.label + '</strong> — ' + a.choice.desc +
            '<span class="alt-effect">Cash ' + before.cash + ' → ' + a.state.cash +
            ' · Debt ' + before.debt + ' → ' + a.state.debt +
            ' · Stability ' + before.stability + ' → ' + a.state.stability +
            ' · score ' + a.score + '</span>' +
            '<span class="alt-why">' + a.choice.why + '</span></li>';
        }).join('') +
      '</ul></div>' +
      '<p class="outcome-links">Go deeper: <a href="../learn/#' + event.learn + '">Learn: ' + event.learn.replace(/-/g, ' ') + '</a> · ' +
      '<a href="../tools/#' + event.tool + '">Try the ' + event.tool + ' tool</a></p>';
    outcome.classList.remove('hidden');
    var next = $('#sim-next');
    next.textContent = index === run.length - 1 ? 'See your verdict' : 'Next decision';
    next.classList.remove('hidden');
    next.focus({ preventScroll: true });
  }

  function next() {
    if (index >= run.length - 1) { finish(false); return; }
    index++;
    var step = applyInterest(state);
    var status = $('#interest-status');
    if (step) {
      timelineEntry(
        '<strong>Before Event ' + (index + 1) + '</strong>' +
        '<span>Debt interest +' + step.interest + ' (4% of your debt) · Stability ' +
        fmtDelta(step.stabilityHit) + ' — high debt strains stability.</span>',
        'interest'
      );
      if (status) {
        status.textContent = 'Before Event ' + (index + 1) + ': debt interest +' + step.interest +
          ' (4% of debt), stability ' + fmtDelta(step.stabilityHit) + '.';
      }
    } else if (status) {
      status.textContent = 'Before Event ' + (index + 1) + ': no debt, so no interest was added.';
    }
    updateStatus();
    renderEvent();
  }

  function finish() {
    var finalScore = scoreOf(state);
    var band = gradeFor(finalScore);
    var counts = { spend: 0, borrow: 0, balanced: 0 };
    decisionTags.forEach(function (t) { counts[t]++; });

    /* Strengths and improvements, derived from the run. */
    var strengths = [], improvements = [];
    if (counts.borrow === 0) strengths.push('You never leaned on new borrowing — every decision was paid for from cash or balance.');
    if (state.debt < START.debt) strengths.push('You finished with less debt than you started with (' + START.debt + ' → ' + state.debt + '), so less of your future income goes to interest.');
    if (state.stability >= START.stability) strengths.push('You protected stability — it ended at ' + state.stability + ', against ' + START.stability + ' at the start.');
    if (counts.balanced >= 3) strengths.push('You split the difference at least three times, improving two fronts at once instead of betting everything on one.');
    if (state.cash >= START.cash) strengths.push('Your cash reserves ended at or above where they started (' + state.cash + ').');
    if (strengths.length === 0) strengths.push('You worked through seven real tradeoffs and finished the year — that is the whole point of the exercise.');
    if (counts.borrow >= 3) improvements.push('You borrowed in ' + counts.borrow + ' of 7 decisions. Try a run where you pay from cash or split the cost, and watch what happens to the interest steps between events.');
    if (state.debt > START.debt) improvements.push('Your debt grew (' + START.debt + ' → ' + state.debt + '). High-interest balances are the most expensive thing in this game — clearing them first usually beats holding cash.');
    if (state.cash < 40) improvements.push('Cash ended low at ' + state.cash + '. A thin cushion means the next surprise lands on a card; rebuilding reserves is the first priority.');
    if (state.stability < START.stability) improvements.push('Stability slipped (' + START.stability + ' → ' + state.stability + '). Choices that protect breathing room — a sinking fund, a matched retirement contribution, a planned purchase — rebuild it.');
    if (improvements.length === 0) improvements.push('Your weak spots are small. The next step is a harder run: protect cash while also cutting debt, and see if you can hold a score above 80.');

    /* What-if: the two decisions where the best alternative would have
       changed the score most, measured right after that decision. */
    var whatIfs = log.filter(function (e) { return e.type === 'event'; }).map(function (e) {
      var best = e.alternatives.slice().sort(function (a, b) { return b.score - a.score; })[0];
      return { entry: e, best: best, diff: best.score - e.scoreAfter };
    }).sort(function (a, b) { return Math.abs(b.diff) - Math.abs(a.diff); }).slice(0, 2);

    var patternText = 'You borrowed in ' + counts.borrow + ' of 7 decisions, paid from cash in ' +
      counts.spend + ', and split the difference in ' + counts.balanced + '. ' +
      (counts.borrow === 0 ? 'You never added new debt.' :
        counts.borrow >= 3 ? 'Borrowing was your most-used tool — convenient now, expensive between events.' :
        'Borrowing was occasional, not habitual.') +
      ' Stability ' + (state.stability >= START.stability ? 'held or improved' : 'slipped') +
      ' over the run (' + START.stability + ' → ' + state.stability + ').';

    var stage = $('#sim-stage');
    stage.innerHTML =
      '<span class="round">Final position · Verdict</span>' +
      '<h2 id="verdict-title" tabindex="-1">' + band.name + '</h2>' +
      '<div class="final-score" aria-label="Final decision score ' + finalScore + ' out of 100">' + finalScore + '<span> / 100</span></div>' +
      '<p class="band-meaning">' + band.meaning + '</p>' +
      '<p class="band-scale">Bands: 80+ Resilient · 60–79 Steady · 40–59 Stretched · below 40 Fragile. ' +
      'You landed in <strong>' + band.name + '</strong> with a score of ' + finalScore + '.</p>' +
      '<ul class="final-meters">' +
        '<li>Cash <strong>' + state.cash + '</strong> <span>(started ' + START.cash + ')</span></li>' +
        '<li>Debt <strong>' + state.debt + '</strong> <span>(started ' + START.debt + ')</span></li>' +
        '<li>Stability <strong>' + state.stability + '</strong> <span>(started ' + START.stability + ')</span></li>' +
      '</ul>' +
      '<p class="formula-note">Score = (Cash ' + state.cash + ' + Stability ' + state.stability +
      ' + freedom from debt ' + (100 - state.debt) + ') ÷ 3 = ' + finalScore +
      '. Each meter is 0–100; debt counts inverted because lower debt is better.</p>' +
      '<section class="verdict-section"><h3>Your decision pattern</h3><p>' + patternText + '</p></section>' +
      '<section class="verdict-section"><h3>What you did well</h3><ul>' +
        strengths.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul></section>' +
      '<section class="verdict-section"><h3>What to improve</h3><ul>' +
        improvements.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul></section>' +
      '<section class="verdict-section"><h3>What would have happened if…</h3>' +
        whatIfs.map(function (w) {
          var e = w.entry;
          return '<p><strong>' + e.event.title + ':</strong> you chose “' + e.choice.label +
            '” and scored ' + e.scoreAfter + ' after that decision. Choosing “' + w.best.choice.label +
            '” instead would have left you at Cash ' + w.best.state.cash + ' · Debt ' + w.best.state.debt +
            ' · Stability ' + w.best.state.stability + ' — a score of ' + w.best.score +
            ' (' + fmtDelta(w.diff) + '), measured right after that decision, before later events. ' +
            w.best.choice.why + '</p>';
        }).join('') +
      '<p class="whatif-note">These comparisons are measured right after the decision itself, before later events and interest steps — they show the fork in the road, not a rewritten run.</p></section>' +
      '<div class="result-actions">' +
        '<button class="game-start" id="sim-restart" type="button">Play again — new set of 7</button>' +
        '<button class="line-button" id="sim-review" type="button">Review my run</button>' +
      '</div>' +
      '<p class="result-links">Keep learning: <a href="../learn/#emergency-fund">Emergency fund</a> · ' +
      '<a href="../learn/#apr">APR</a> · <a href="../learn/#credit-utilization">Credit utilization</a> · ' +
      '<a href="../tools/#payoff">Credit payoff tool</a> · <a href="../tools/#emergency">Emergency fund tool</a></p>';
    updateStatus();
    index = run.length;
    renderProgress();
    var bar = $('#progress-fill');
    if (bar) bar.style.width = '100%';
    var reviewBtn = $('#sim-review');
    if (reviewBtn) reviewBtn.addEventListener('click', function () {
      var tl = $('#run-timeline-wrap');
      if (tl && typeof tl.scrollIntoView === 'function') tl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    var restartBtn = $('#sim-restart');
    if (restartBtn) restartBtn.addEventListener('click', start);
    var vt = $('#verdict-title');
    if (vt) vt.focus({ preventScroll: true });
  }

  function start() {
    run = buildRun(Math.random);
    index = 0;
    state = clampState(START);
    chosen = false;
    log = [];
    decisionTags = [];
    var onboarding = $('#game-onboarding');
    if (onboarding) onboarding.classList.add('hidden');
    var sim = $('#simulator');
    if (sim) sim.classList.remove('hidden');
    var tl = $('#run-timeline');
    if (tl) tl.innerHTML = '';
    /* Rebuild the stage skeleton: finish() replaced it with the verdict. */
    var stage = $('#sim-stage');
    if (stage) {
      stage.innerHTML =
        '<div class="event-progress" aria-label="Progress through the run">' +
        '<div class="progress-bar" aria-hidden="true"><span id="progress-fill"></span></div>' +
        '<div class="progress-dots" id="progress-dots"></div></div>' +
        '<div class="event-topline"><span class="round" id="round-label"></span>' +
        '<span class="event-category" id="event-category"></span></div>' +
        '<h2 id="scenario-title" tabindex="-1"></h2>' +
        '<p id="scenario-copy"></p>' +
        '<div class="sim-choices" id="sim-choices"></div>' +
        '<div class="sim-outcome hidden" id="sim-outcome" aria-live="polite"></div>' +
        '<button class="next-button hidden" id="sim-next" type="button">Next decision</button>';
      var nb = stage.querySelector('#sim-next');
      if (nb) nb.addEventListener('click', next);
    }
    var status = $('#interest-status');
    if (status) status.textContent = 'No interest yet — interest is added before Events 2–7, only while you carry debt.';
    updateStatus();
    renderEvent();
    var stage = $('#sim-stage');
    if (stage && typeof stage.scrollIntoView === 'function') stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  var startBtn = $('#game-start');
  if (startBtn) startBtn.addEventListener('click', start);
  var nextBtn = $('#sim-next');
  if (nextBtn) nextBtn.addEventListener('click', next);
  var restartTop = $('#sim-restart-top');
  if (restartTop) restartTop.addEventListener('click', start);
  updateStatus();
}
