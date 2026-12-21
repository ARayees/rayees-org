/* Embedded 15-question financial literacy check-in on the Learn page.
   Preserves the original question bank and uses supportive, topic-level feedback
   that links straight to lessons in the library below. */
'use strict';

(function initLearnQuiz() {
  const startBtn = document.querySelector('#inline-quiz-start');
  const quizHead = document.querySelector('.learn-quiz-head');
  const panel = document.querySelector('#inline-quiz-panel');
  const resultPanel = document.querySelector('#inline-quiz-result');
  const countEl = document.querySelector('#iq-count');
  const scoreEl = document.querySelector('#iq-score');
  const progressEl = document.querySelector('#iq-progress');
  const badgeEl = document.querySelector('#iq-topic-badge');
  const questionEl = document.querySelector('#iq-question');
  const answersEl = document.querySelector('#iq-answers');
  const feedbackEl = document.querySelector('#iq-feedback');
  const nextBtn = document.querySelector('#iq-next');
  const restartBtn = document.querySelector('#iq-restart');
  const breakdownEl = document.querySelector('#iq-topic-breakdown');
  if (!startBtn || !panel || !resultPanel) return;

  const CONCEPT_LABELS = {
    'emergency-fund': 'Emergency fund',
    'credit-utilization': 'Credit utilization',
    'apr': 'APR',
    'compound-growth': 'Compound growth',
    'diversification': 'Diversification',
    'index-fund': 'Index fund',
    'inflation': 'Inflation',
    'roth-ira': 'Roth IRA',
    '401k': '401(k)',
    '529-plan': '529 plan',
    'net-worth': 'Net worth',
    'budget': 'Cash-flow planning',
    'saving': 'Saving vs. investing',
    'hsa': 'HSA',
    'fsa': 'FSA'
  };

  const QUESTION_BANK = [
    ['emergency-fund', 'Your car needs a surprise $600 repair. Which money is meant for this?', 'A dedicated emergency fund', ['A dedicated emergency fund', 'A vacation savings fund', 'A retirement account', 'A store credit card']],
    ['emergency-fund', 'When setting an emergency-fund target, which costs matter most?', 'Essential monthly expenses', ['Essential monthly expenses', 'Occasional luxury purchases', 'Future investment gains', 'Available credit limits']],
    ['apr', 'You may carry a card balance. Which number helps compare its cost?', 'The card APR', ['The card APR', 'The reward rate', 'The credit limit', 'The statement date']],
    ['apr', 'Why can paying only the card minimum keep you in debt longer?', 'More interest keeps adding', ['More interest keeps adding', 'The limit resets monthly', 'Rewards stop earning', 'The account closes early']],
    ['credit-utilization', 'Your card balance rises, but its limit stays the same. What happens?', 'Utilization goes up', ['Utilization goes up', 'Utilization goes down', 'The limit goes up', 'The score stays fixed']],
    ['credit-utilization', 'You owe $500 on a card with a $2,000 limit. What is the utilization?', '25%', ['25%', '10%', '40%', '75%']],
    ['compound-growth', 'Two people invest the same monthly amount. Who usually benefits more from compounding?', 'The person who starts earlier', ['The person who starts earlier', 'The person who checks daily', 'The person with one stock', 'The person who trades often']],
    ['compound-growth', 'What makes compound growth different from simple growth?', 'Prior growth can earn more', ['Prior growth can earn more', 'Fees disappear over time', 'Returns become guaranteed', 'Taxes are always avoided']],
    ['diversification', 'Most of your investments are in one company. What would improve diversification?', 'Adding different assets', ['Adding different assets', 'Buying more of it', 'Checking the price often', 'Moving it to one sector']],
    ['diversification', 'What problem does diversification help reduce?', 'Reliance on one outcome', ['Reliance on one outcome', 'Every possible market loss', 'All effects of inflation', 'Every investment fee']],
    ['index-fund', 'Which choice usually spreads money across more companies?', 'A broad index fund', ['A broad index fund', 'One company stock', 'One corporate bond', 'Cash in one account']],
    ['index-fund', 'Before choosing an index fund, what is most useful to compare?', 'Holdings and fees', ['Holdings and fees', 'Logo and fund name', 'Yesterday and today', 'App color and layout']],
    ['inflation', 'Your grocery budget buys less than it did last year. What is likely at work?', 'Rising prices', ['Rising prices', 'Falling credit limits', 'Lower account access', 'Faster compounding']],
    ['inflation', 'Why should a long-term savings goal account for inflation?', 'Future costs may be higher', ['Future costs may be higher', 'Returns become guaranteed', 'Taxes disappear later', 'Credit limits may rise']],
    ['roth-ira', 'Which money generally goes into a Roth IRA?', 'Money already taxed', ['Money already taxed', 'Only employer money', 'Money from a mortgage', 'Untaxed card rewards']],
    ['roth-ira', 'After opening an IRA, what decision still needs to be made?', 'Which investments to hold', ['Which investments to hold', 'Which credit limit to use', 'Which rent date to pick', 'Which deductible to raise']],
    ['401k', 'Your employer offers a 401(k). What is it designed to support?', 'Retirement saving', ['Retirement saving', 'Emergency borrowing', 'Credit score tracking', 'Monthly bill payment']],
    ['401k', 'Why is an employer match worth checking before setting your contribution?', 'It may add employer money', ['It may add employer money', 'It guarantees investment gains', 'It removes every account fee', 'It replaces your paycheck']],
    ['529-plan', 'A family is saving for future education costs. Which account is built for that goal?', 'A 529 plan', ['A 529 plan', 'A checking account', 'A credit card', 'An auto loan']],
    ['529-plan', 'When comparing 529 plans, what should you look at?', 'Fees and investment choices', ['Fees and investment choices', 'Card limits and rewards', 'Rent and utility costs', 'Insurance and deductibles']],
    ['net-worth', 'You have $20,000 in assets and $7,000 in debt. What is your net worth?', '$13,000', ['$13,000', '$27,000', '$20,000', '$7,000']],
    ['net-worth', 'What is the healthiest way to think about net worth?', 'A financial snapshot', ['A financial snapshot', 'A measure of character', 'A permanent score', 'A yearly salary']],
    ['budget', 'You are paid Friday. What can a budget help you decide first?', 'Where the money should go', ['Where the money should go', 'Which market will rise', 'How to avoid all spending', 'When a score will change']],
    ['budget', 'Your income rose, but money still feels tight. What should you review?', 'Spending and debt payments', ['Spending and debt payments', 'Only your credit limit', 'Only investment headlines', 'Your bank logo']],
    ['saving', 'You need the money for rent in three months. Where is it generally safer?', 'Accessible cash savings', ['Accessible cash savings', 'A volatile stock fund', 'A long-term retirement plan', 'A single company stock']],
    ['saving', 'What tradeoff usually separates investing from saving?', 'More risk for possible growth', ['More risk for possible growth', 'More access with no risk', 'Guaranteed gains every year', 'No change in value']],
    ['diversification', 'Which plan best matches a diversified approach?', 'Mixing assets for the goal', ['Mixing assets for the goal', 'Picking one recent winner', 'Avoiding every investment', 'Following one online tip']],
    ['apr', 'You are paying off a card. Why can new purchases slow the plan?', 'They add to the balance', ['They add to the balance', 'They lower the APR', 'They raise your savings', 'They erase old interest']]
  ].map(([concept, q, correct, options]) => ({ concept, q, correct, options }));

  function shuffle(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function buildQuizOrder() {
    const counts = {};
    return shuffle(QUESTION_BANK).filter(item => {
      counts[item.concept] = counts[item.concept] || 0;
      if (counts[item.concept] >= 2) return false;
      counts[item.concept] += 1;
      return true;
    }).slice(0, 15);
  }

  let quizOrder = [];
  let qIndex = 0;
  let score = 0;
  let topicStats = {};

  function startQuiz() {
    quizOrder = buildQuizOrder();
    qIndex = 0;
    score = 0;
    topicStats = {};
    if (quizHead) quizHead.classList.add('hidden');
    resultPanel.classList.add('hidden');
    panel.classList.remove('hidden');
    renderQuestion();
  }

  function renderQuestion() {
    const item = quizOrder[qIndex];
    countEl.textContent = `${qIndex + 1} / ${quizOrder.length}`;
    scoreEl.textContent = `${score} correct`;
    progressEl.style.width = `${((qIndex + 1) / quizOrder.length) * 100}%`;
    badgeEl.textContent = `Topic · ${CONCEPT_LABELS[item.concept] || item.concept}`;
    questionEl.textContent = item.q;
    answersEl.innerHTML = '';
    feedbackEl.textContent = '';
    nextBtn.classList.add('hidden');

    shuffle(item.options).forEach(option => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'answer';
      button.textContent = option;
      button.addEventListener('click', () => {
        [...answersEl.children].forEach(a => { a.disabled = true; });
        topicStats[item.concept] = topicStats[item.concept] || { right: 0, total: 0 };
        topicStats[item.concept].total += 1;

        const isCorrect = option === item.correct;
        if (isCorrect) {
          score += 1;
          topicStats[item.concept].right += 1;
          button.classList.add('correct');
          feedbackEl.textContent = 'Nice work — that matches the concept in the library below.';
        } else {
          button.classList.add('incorrect');
          [...answersEl.children].find(a => a.textContent === item.correct)?.classList.add('correct');
          feedbackEl.textContent = `Good one to revisit. Look for the ${CONCEPT_LABELS[item.concept] || item.concept} lesson after you finish.`;
        }
        scoreEl.textContent = `${score} correct`;
        nextBtn.textContent = qIndex + 1 < quizOrder.length ? 'Next question' : 'See topic summary';
        nextBtn.classList.remove('hidden');
      });
      answersEl.appendChild(button);
    });
  }

  function jumpToLesson(conceptId) {
    if (typeof window.selectLesson === 'function') {
      window.selectLesson(conceptId, { push: true, focus: true, scroll: true });
    } else {
      window.location.hash = conceptId;
    }
  }

  function renderResult() {
    panel.classList.add('hidden');
    resultPanel.classList.remove('hidden');
    document.querySelector('#iq-result-score').textContent = `${score}/${quizOrder.length}`;

    let title = 'Great starting map.';
    let copy = 'This is not a test or grade—most people were never taught these terms. Pick any topic below to start building comfort at your own pace.';
    if (score >= 12) {
      title = 'You already recognize most of these basics.';
      copy = 'Still worth skimming any topic you missed—or jump into the College Student Course, Decision Lab, or calculators to put these ideas into practice.';
    } else if (score >= 7) {
      title = 'You have a solid base to build on.';
      copy = 'You answered several everyday scenarios comfortably. Use the lessons below to fill in the specific concepts you want to review.';
    }
    document.querySelector('#iq-result-title').textContent = title;
    document.querySelector('#iq-result-copy').textContent = copy;

    const entries = Object.entries(topicStats);
    const toReview = entries.filter(([, s]) => s.right < s.total);
    const solid = entries.filter(([, s]) => s.right === s.total);

    let html = '';
    if (toReview.length) {
      html += '<div class="iq-group"><h4>Topics worth reviewing</h4><div class="iq-topic-grid">' +
        toReview.map(([concept, s]) =>
          `<button type="button" class="iq-topic-link needs-review" data-jump-lesson="${concept}"><strong>${CONCEPT_LABELS[concept] || concept}</strong><span>${s.right}/${s.total} answered · Open lesson →</span></button>`
        ).join('') +
        '</div></div>';
    }
    if (solid.length) {
      html += '<div class="iq-group"><h4>Topics you got right</h4><div class="iq-topic-grid">' +
        solid.map(([concept, s]) =>
          `<button type="button" class="iq-topic-link solid" data-jump-lesson="${concept}"><strong>${CONCEPT_LABELS[concept] || concept}</strong><span>${s.right}/${s.total} answered · Review anyway →</span></button>`
        ).join('') +
        '</div></div>';
    }
    breakdownEl.innerHTML = html;
    breakdownEl.querySelectorAll('[data-jump-lesson]').forEach(btn => {
      btn.addEventListener('click', () => jumpToLesson(btn.dataset.jumpLesson));
    });
  }

  startBtn.addEventListener('click', startQuiz);
  nextBtn.addEventListener('click', () => {
    qIndex += 1;
    if (qIndex < quizOrder.length) renderQuestion();
    else renderResult();
  });
  restartBtn.addEventListener('click', startQuiz);

  if (window.location.hash === '#quiz') {
    startBtn.focus({ preventScroll: true });
    document.querySelector('#quiz')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
})();
