document.documentElement.classList.add('motion-ready');

const hero = document.querySelector('.hero-home');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reducedMotion) {
  let scrollFrame = 0;
  const updateHeroMotion = () => {
    const progress = Math.min(1, Math.max(0, window.scrollY / (hero.offsetHeight * .72)));
    hero.style.setProperty('--title-shift', `${progress * -34}px`);
    scrollFrame = 0;
  };
  window.addEventListener('scroll', () => {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateHeroMotion);
  }, { passive: true });
  window.addEventListener('resize', updateHeroMotion, { passive: true });
  updateHeroMotion();
}

const wordSwitch = document.querySelector('.word-switch');
if (wordSwitch) {
  const primary = wordSwitch.querySelector('.word-primary');
  const easter = wordSwitch.querySelector('.word-easter');
  const measureWords = () => {
    wordSwitch.style.setProperty('--sense-width', `${primary.getBoundingClientRect().width}px`);
    wordSwitch.style.setProperty('--cents-width', `${easter.getBoundingClientRect().width}px`);
  };
  measureWords();
  window.addEventListener('resize', measureWords, { passive: true });
  wordSwitch.addEventListener('click', () => {
    const isCents = wordSwitch.classList.toggle('is-cents');
    wordSwitch.setAttribute('aria-pressed', String(isCents));
    wordSwitch.setAttribute('aria-label', isCents ? 'Show Sense' : 'Show Cents');
  });
}

const quizModal = document.querySelector('#quiz-modal');
const quizDialog = document.querySelector('.quiz-dialog');
const quizDialogBody = document.querySelector('.quiz-dialog-body');
const quizCloseButton = document.querySelector('.quiz-close');
let quizReturnFocus = null;

function openQuiz() {
  quizReturnFocus = document.activeElement;
  quizModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  requestAnimationFrame(() => quizCloseButton.focus());
}

function closeQuiz() {
  quizModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  clearConfetti();
  quizReturnFocus?.focus();
}

document.querySelectorAll('[data-open-quiz]').forEach(button => button.addEventListener('click', openQuiz));
document.querySelectorAll('[data-close-quiz]').forEach(button => button.addEventListener('click', closeQuiz));

if (new URLSearchParams(window.location.search).get('quiz') === 'open') {
  window.history.replaceState({}, '', window.location.pathname);
  requestAnimationFrame(openQuiz);
}

document.addEventListener('keydown', event => {
  if (quizModal.getAttribute('aria-hidden') === 'true') return;
  if (event.key === 'Escape') {
    closeQuiz();
    return;
  }
  if (event.key !== 'Tab') return;
  const focusable = [...quizDialog.querySelectorAll('a[href], button:not([disabled])')]
    .filter(element => element.offsetParent !== null);
  const first = focusable[0];
  const last = focusable.at(-1);
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

const topics = [
  { label: 'compound growth', href: 'learn/#compound-growth' },
  { label: 'credit utilization', href: 'learn/#credit-utilization' },
  { label: 'diversification', href: 'learn/#diversification' },
  { label: 'inflation', href: 'learn/#inflation' },
  { label: 'emergency funds', href: 'learn/#emergency-fund' },
  { label: 'Roth IRAs', href: 'learn/#roth-ira' },
  { label: '401(k)s', href: 'learn/#401k' },
  { label: '529 plans', href: 'learn/#529-plan' },
  { label: 'net worth', href: 'learn/#net-worth' }
];
const learningTopic = document.querySelector('#learning-topic');
let topicIndex = 0;

function setTopic() {
  learningTopic.textContent = topics[topicIndex].label;
  learningTopic.href = topics[topicIndex].href;
}

if (!reducedMotion) {
  setInterval(async () => {
    const out = learningTopic.animate(
      [{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(-32%)', opacity: 0 }],
      { duration: 300, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }
    );
    await out.finished.catch(() => {});
    out.cancel();
    topicIndex = (topicIndex + 1) % topics.length;
    setTopic();
    const incoming = learningTopic.animate(
      [{ transform: 'translateY(32%)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }],
      { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' }
    );
    await incoming.finished.catch(() => {});
    incoming.cancel();
  }, 3200);
}

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: .16 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const questions = [
  ['emergency-fund','Your car needs a surprise $600 repair. Which money is meant for this?','A dedicated emergency fund',['A dedicated emergency fund','A vacation savings fund','A retirement account','A store credit card']],
  ['emergency-fund','When setting an emergency-fund target, which costs matter most?','Essential monthly expenses',['Essential monthly expenses','Occasional luxury purchases','Future investment gains','Available credit limits']],
  ['apr','You may carry a card balance. Which number helps compare its cost?','The card APR',['The card APR','The reward rate','The credit limit','The statement date']],
  ['apr','Why can paying only the card minimum keep you in debt longer?','More interest keeps adding',['More interest keeps adding','The limit resets monthly','Rewards stop earning','The account closes early']],
  ['credit-utilization','Your card balance rises, but its limit stays the same. What happens?','Utilization goes up',['Utilization goes up','Utilization goes down','The limit goes up','The score stays fixed']],
  ['credit-utilization','You owe $500 on a card with a $2,000 limit. What is the utilization?','25%',['25%','10%','40%','75%']],
  ['compound-growth','Two people invest the same monthly amount. Who usually benefits more from compounding?','The person who starts earlier',['The person who starts earlier','The person who checks daily','The person with one stock','The person who trades often']],
  ['compound-growth','What makes compound growth different from simple growth?','Prior growth can earn more',['Prior growth can earn more','Fees disappear over time','Returns become guaranteed','Taxes are always avoided']],
  ['diversification','Most of your investments are in one company. What would improve diversification?','Adding different assets',['Adding different assets','Buying more of it','Checking the price often','Moving it to one sector']],
  ['diversification','What problem does diversification help reduce?','Reliance on one outcome',['Reliance on one outcome','Every possible market loss','All effects of inflation','Every investment fee']],
  ['index-fund','Which choice usually spreads money across more companies?','A broad index fund',['A broad index fund','One company stock','One corporate bond','Cash in one account']],
  ['index-fund','Before choosing an index fund, what is most useful to compare?','Holdings and fees',['Holdings and fees','Logo and fund name','Yesterday and today','App color and layout']],
  ['inflation','Your grocery budget buys less than it did last year. What is likely at work?','Rising prices',['Rising prices','Falling credit limits','Lower account access','Faster compounding']],
  ['inflation','Why should a long-term savings goal account for inflation?','Future costs may be higher',['Future costs may be higher','Returns become guaranteed','Taxes disappear later','Credit limits may rise']],
  ['roth-ira','Which money generally goes into a Roth IRA?','Money already taxed',['Money already taxed','Only employer money','Money from a mortgage','Untaxed card rewards']],
  ['roth-ira','After opening an IRA, what decision still needs to be made?','Which investments to hold',['Which investments to hold','Which credit limit to use','Which rent date to pick','Which deductible to raise']],
  ['401k','Your employer offers a 401(k). What is it designed to support?','Retirement saving',['Retirement saving','Emergency borrowing','Credit score tracking','Monthly bill payment']],
  ['401k','Why is an employer match worth checking before setting your contribution?','It may add employer money',['It may add employer money','It guarantees investment gains','It removes every account fee','It replaces your paycheck']],
  ['529-plan','A family is saving for future education costs. Which account is built for that goal?','A 529 plan',['A 529 plan','A checking account','A credit card','An auto loan']],
  ['529-plan','When comparing 529 plans, what should you look at?','Fees and investment choices',['Fees and investment choices','Card limits and rewards','Rent and utility costs','Insurance and deductibles']],
  ['net-worth','You have $20,000 in assets and $7,000 in debt. What is your net worth?','$13,000',['$13,000','$27,000','$20,000','$7,000']],
  ['net-worth','What is the healthiest way to think about net worth?','A financial snapshot',['A financial snapshot','A measure of character','A permanent score','A yearly salary']],
  ['budget','You are paid Friday. What can a budget help you decide first?','Where the money should go',['Where the money should go','Which market will rise','How to avoid all spending','When a score will change']],
  ['budget','Your income rose, but money still feels tight. What should you review?','Spending and debt payments',['Spending and debt payments','Only your credit limit','Only investment headlines','Your bank logo']],
  ['saving','You need the money for rent in three months. Where is it generally safer?','Accessible cash savings',['Accessible cash savings','A volatile stock fund','A long-term retirement plan','A single company stock']],
  ['saving','What tradeoff usually separates investing from saving?','More risk for possible growth',['More risk for possible growth','More access with no risk','Guaranteed gains every year','No change in value']],
  ['diversification','Which plan best matches a diversified approach?','Mixing assets for the goal',['Mixing assets for the goal','Picking one recent winner','Avoiding every investment','Following one online tip']],
  ['apr','You are paying off a card. Why can new purchases slow the plan?','They add to the balance',['They add to the balance','They lower the APR','They raise your savings','They erase old interest']]
].map(([concept,q,correct,options])=>({concept,q,correct,options}));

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
  return shuffle(questions).filter(item => {
    counts[item.concept] = counts[item.concept] || 0;
    if (counts[item.concept] >= 2) return false;
    counts[item.concept] += 1;
    return true;
  }).slice(0, 15);
}

let quizOrder = buildQuizOrder();
let questionIndex = 0;
let score = 0;
let missedConcepts = {};
const questionEl = document.querySelector('#quiz-question');
const answersEl = document.querySelector('#quiz-answers');
const feedbackEl = document.querySelector('#quiz-feedback');
const nextButton = document.querySelector('#quiz-next');

function renderQuestion() {
  const item = quizOrder[questionIndex];
  document.querySelector('#quiz-count').textContent = `${questionIndex + 1} / ${quizOrder.length}`;
  document.querySelector('#quiz-score').textContent = `${score} correct`;
  document.querySelector('#quiz-progress').style.width = `${((questionIndex + 1) / quizOrder.length) * 100}%`;
  questionEl.textContent = item.q;
  answersEl.innerHTML = '';
  feedbackEl.textContent = '';
  nextButton.classList.add('hidden');

  shuffle(item.options).forEach(option => {
    const button = document.createElement('button');
    button.className = 'answer';
    button.textContent = option;
    button.addEventListener('click', () => {
      [...answersEl.children].forEach(answer => { answer.disabled = true; });
      const isCorrect = option === item.correct;
      if (isCorrect) {
        score += 1;
        button.classList.add('correct');
        feedbackEl.textContent = '';
      } else {
        missedConcepts[item.concept] = (missedConcepts[item.concept] || 0) + 1;
        button.classList.add('incorrect');
        [...answersEl.children].find(answer => answer.textContent === item.correct)?.classList.add('correct');
        feedbackEl.textContent = '';
      }
      document.querySelector('#quiz-score').textContent = `${score} correct`;
      nextButton.classList.remove('hidden');
    });
    answersEl.appendChild(button);
  });
}

function showResult() {
  document.querySelector('#quiz-panel').classList.add('hidden');
  const resultPanel = document.querySelector('#quiz-result');
  resultPanel.classList.remove('hidden');
  document.querySelector('#result-score').textContent = `${score}/${quizOrder.length}`;
  const results = score <= 4
    ? 'Start with the foundation.'
    : score <= 8
      ? 'You know the essentials.'
      : score <= 12
        ? 'Your foundation is strong.'
        : 'You know your way around the basics.';
  document.querySelector('#result-title').textContent = results;
  document.querySelector('#result-copy').textContent = 'Continue with a topic, tool, or game.';
  const recommendations = Object.entries(missedConcepts).sort((a,b) => b[1]-a[1]).slice(0,3);
  const learning = document.querySelector('#result-learning');
  const recommendationEl = document.querySelector('#result-recommendations');
  if (recommendations.length) {
    const labels = {'emergency-fund':'Emergency fund','credit-utilization':'Credit utilization','apr':'APR','compound-growth':'Compound growth','diversification':'Diversification','index-fund':'Index funds','inflation':'Inflation','roth-ira':'Roth IRA','401k':'401(k)','529-plan':'529 plans','net-worth':'Net worth','budget':'Cash flow','saving':'Saving vs. investing'};
    recommendationEl.innerHTML = recommendations.map(([concept,count]) => `<a href="learn/#${concept}"><span>${count} missed</span><strong>Learn about ${labels[concept]}</strong></a>`).join('');
    learning.classList.remove('hidden');
  } else learning.classList.add('hidden');
  quizDialogBody.scrollTop = 0;
  launchConfetti();
}

const confettiLayer = document.querySelector('#confetti');
let confettiFrame = 0;

function clearConfetti() {
  if (confettiFrame) cancelAnimationFrame(confettiFrame);
  confettiFrame = 0;
  confettiLayer.replaceChildren();
}

function launchConfetti() {
  if (reducedMotion) return;
  clearConfetti();
  const colors = ['#A7BFC0', '#73758C', '#7E969A', '#754F52', '#D8C7B9'];
  const originX = window.innerWidth / 2;
  const originY = Math.min(window.innerHeight * .28, 230);
  const particles = Array.from({ length: 84 }, (_, index) => {
    const piece = document.createElement('i');
    const size = 6 + Math.random() * 8;
    piece.style.width = `${size}px`;
    piece.style.height = `${size * (.38 + Math.random() * .36)}px`;
    piece.style.background = colors[index % colors.length];
    piece.style.borderRadius = Math.random() > .76 ? '50%' : '1px';
    confettiLayer.appendChild(piece);
    return {
      piece,
      x: originX,
      y: originY,
      vx: (Math.random() - .5) * 760,
      vy: -(590 + Math.random() * 430),
      gravity: 980 + Math.random() * 520,
      drag: .08 + Math.random() * .12,
      rotation: Math.random() * 360,
      spin: (Math.random() - .5) * 780,
      phase: Math.random() * Math.PI * 2,
      flutter: 7 + Math.random() * 7,
      age: 0,
      life: 2.9 + Math.random() * 1.1
    };
  });

  let previousTime = performance.now();
  const animateConfetti = currentTime => {
    const elapsed = Math.min((currentTime - previousTime) / 1000, .034);
    previousTime = currentTime;
    let activeParticles = 0;

    particles.forEach(particle => {
      if (particle.age >= particle.life || particle.y > window.innerHeight + 70) {
        particle.piece.style.opacity = '0';
        return;
      }
      activeParticles += 1;
      particle.age += elapsed;
      particle.vy += particle.gravity * elapsed;
      particle.vx *= Math.exp(-particle.drag * elapsed);
      particle.x += particle.vx * elapsed;
      particle.y += particle.vy * elapsed;
      particle.rotation += particle.spin * elapsed;
      particle.phase += particle.flutter * elapsed;
      const sway = Math.sin(particle.phase) * 5;
      const fadeStart = particle.life - .55;
      particle.piece.style.opacity = particle.age > fadeStart
        ? String(Math.max(0, (particle.life - particle.age) / .55))
        : '1';
      particle.piece.style.transform = `translate3d(${particle.x + sway}px, ${particle.y}px, 0) rotate(${particle.rotation}deg)`;
    });

    if (activeParticles) confettiFrame = requestAnimationFrame(animateConfetti);
    else clearConfetti();
  };

  confettiFrame = requestAnimationFrame(animateConfetti);
}

nextButton.addEventListener('click', () => {
  questionIndex += 1;
  if (questionIndex < quizOrder.length) renderQuestion();
  else showResult();
});

document.querySelector('#quiz-restart').addEventListener('click', () => {
  clearConfetti();
  quizOrder = buildQuizOrder();
  questionIndex = 0;
  score = 0;
  missedConcepts = {};
  document.querySelector('#quiz-panel').classList.remove('hidden');
  document.querySelector('#quiz-result').classList.add('hidden');
  quizDialogBody.scrollTop = 0;
  renderQuestion();
});

renderQuestion();
