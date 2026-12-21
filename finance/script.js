document.documentElement.classList.add('motion-ready');

// Redirect legacy ?quiz=open bookmarks to the quiz on the Learn page.
if (new URLSearchParams(window.location.search).get('quiz') === 'open') {
  window.location.replace('learn/#quiz');
}

const hero = document.querySelector('.hero-home');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (hero && !reducedMotion) {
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

// Rotating "What is..." concepts covering all 13 terms from the brief.
const rotatingTopics = [
  { label: 'a Roth IRA?', href: 'learn/#roth-ira' },
  { label: 'a 401(k)?', href: 'learn/#401k' },
  { label: 'a 529 plan?', href: 'learn/#529-plan' },
  { label: 'an HSA?', href: 'learn/#hsa' },
  { label: 'an FSA?', href: 'learn/#fsa' },
  { label: 'compound growth?', href: 'learn/#compound-growth' },
  { label: 'credit utilization?', href: 'learn/#credit-utilization' },
  { label: 'APR?', href: 'learn/#apr' },
  { label: 'an index fund?', href: 'learn/#index-fund' },
  { label: 'diversification?', href: 'learn/#diversification' },
  { label: 'inflation?', href: 'learn/#inflation' },
  { label: 'an emergency fund?', href: 'learn/#emergency-fund' },
  { label: 'net worth?', href: 'learn/#net-worth' }
];
const learningTopic = document.querySelector('#learning-topic');
let topicIndex = 0;

function setTopic() {
  if (!learningTopic) return;
  learningTopic.textContent = rotatingTopics[topicIndex].label;
  learningTopic.href = rotatingTopics[topicIndex].href;
}

if (learningTopic && !reducedMotion) {
  setInterval(async () => {
    const out = learningTopic.animate(
      [{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(-32%)', opacity: 0 }],
      { duration: 300, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }
    );
    await out.finished.catch(() => {});
    out.cancel();
    topicIndex = (topicIndex + 1) % rotatingTopics.length;
    setTopic();
    const incoming = learningTopic.animate(
      [{ transform: 'translateY(32%)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }],
      { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' }
    );
    await incoming.finished.catch(() => {});
    incoming.cancel();
  }, 3000);
}

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
