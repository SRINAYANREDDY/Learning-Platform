import { categories } from './data/categories.js';
import { renderHome } from './pages/home.js';
import { renderDetail } from './pages/detail.js';

let currentPage = 'home';
let currentCategoryId = null;

function navigate(page, categoryId = null) {
  currentPage = page;
  currentCategoryId = categoryId;
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function render() {
  const app = document.getElementById('app');
  if (currentPage === 'home') {
    app.innerHTML = renderHome(categories);
    attachHomeEvents();
  } else if (currentPage === 'detail') {
    const cat = categories.find(c => c.id === currentCategoryId);
    app.innerHTML = renderDetail(cat);
    attachDetailEvents(cat);
  }
}

function attachHomeEvents() {
  document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
      navigate('detail', card.dataset.id);
    });
  });
}

function attachDetailEvents(cat) {
  // Back button
  document.querySelector('.nav-back')?.addEventListener('click', () => {
    navigate('home');
  });
  document.querySelector('.nav-logo')?.addEventListener('click', () => {
    navigate('home');
  });

  // Tabs
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const tabId = btn.dataset.tab;
      tabContents.forEach(tc => {
        tc.style.display = tc.dataset.tab === tabId ? 'block' : 'none';
      });
    });
  });

  // Show first tab
  if (tabContents.length) tabContents[0].style.display = 'block';

  // Quiz logic
  attachQuizEvents(cat);
}

function attachQuizEvents(cat) {
  let currentQ = 0;
  let score = 0;
  let answered = false;

  function renderQuestion() {
    const container = document.getElementById('quiz-body');
    if (!container) return;
    const q = cat.quiz[currentQ];
    const progress = ((currentQ) / cat.quiz.length) * 100;

    container.innerHTML = `
      <div class="quiz-progress">
        <div class="progress-bar"><div class="progress-fill" style="width:${progress}%"></div></div>
        <span class="progress-text">${currentQ + 1} / ${cat.quiz.length}</span>
      </div>
      <div class="quiz-card">
        <div class="quiz-question">${q.q}</div>
        <div class="quiz-options">
          ${q.opts.map((opt, i) => `
            <button class="quiz-option" data-index="${i}">
              <span class="option-letter">${String.fromCharCode(65+i)}</span>
              ${opt}
            </button>
          `).join('')}
        </div>
        <div class="quiz-feedback" id="quiz-feedback"></div>
      </div>
      <div class="quiz-actions">
        <button class="btn btn-primary" id="next-btn" style="display:none">
          ${currentQ < cat.quiz.length - 1 ? 'Next Question →' : 'See Results →'}
        </button>
      </div>
    `;

    answered = false;

    container.querySelectorAll('.quiz-option').forEach(btn => {
      btn.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        const chosen = parseInt(btn.dataset.index);
        const isCorrect = chosen === q.ans;
        if (isCorrect) score++;

        container.querySelectorAll('.quiz-option').forEach((b, i) => {
          b.disabled = true;
          if (i === q.ans) b.classList.add('correct');
          else if (i === chosen && !isCorrect) b.classList.add('wrong');
        });

        const fb = document.getElementById('quiz-feedback');
        fb.className = `quiz-feedback show ${isCorrect ? 'correct-fb' : 'wrong-fb'}`;
        fb.innerHTML = `<span>${isCorrect ? '✓' : '✗'}</span><span>${q.exp}</span>`;

        document.getElementById('next-btn').style.display = 'inline-flex';
      });
    });

    document.getElementById('next-btn')?.addEventListener('click', () => {
      currentQ++;
      if (currentQ >= cat.quiz.length) showResult(container);
      else renderQuestion();
    });
  }

  function showResult(container) {
    const pct = Math.round((score / cat.quiz.length) * 100);
    let msg = pct >= 80 ? '🎉 Excellent work!' : pct >= 60 ? '👍 Good effort!' : '📖 Keep studying!';
    container.innerHTML = `
      <div class="quiz-result">
        <div class="result-score">${pct}%</div>
        <div class="result-title">${msg}</div>
        <div class="result-sub">You got ${score} out of ${cat.quiz.length} questions correct.</div>
        <button class="btn btn-primary" id="retry-btn">Try Again</button>
      </div>
    `;
    document.getElementById('retry-btn')?.addEventListener('click', () => {
      currentQ = 0; score = 0;
      renderQuestion();
    });
  }

  renderQuestion();
}

// Init
render();
