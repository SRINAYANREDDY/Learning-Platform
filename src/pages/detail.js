function levelColor(level) {
  if (level === 'Beginner') return 'background:rgba(16,185,129,0.12);color:#34d399;';
  if (level === 'Intermediate') return 'background:rgba(245,158,11,0.12);color:#fbbf24;';
  return 'background:rgba(139,92,246,0.12);color:#a78bfa;';
}

export function renderDetail(cat) {
  return `
    <nav class="navbar">
      <a class="nav-logo">
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <rect x="1" y="1" width="9" height="9" rx="2.5" fill="currentColor" opacity="0.9"/>
          <rect x="12" y="1" width="9" height="9" rx="2.5" fill="currentColor" opacity="0.5"/>
          <rect x="1" y="12" width="9" height="9" rx="2.5" fill="currentColor" opacity="0.5"/>
          <rect x="12" y="12" width="9" height="9" rx="2.5" fill="currentColor" opacity="0.25"/>
        </svg>
        <span>Learn</span>Path
      </a>
      <button class="nav-back">
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
          <path d="M10 3L5 8l5 5"/>
        </svg>
        Back to all domains
      </button>
    </nav>

    <main class="detail-page">
      <div class="detail-hero">
        <div class="detail-cat-badge" style="background:${cat.color}18;color:${cat.color};border:1px solid ${cat.color}30;">
          <span style="font-size:18px">${cat.icon}</span>
          ${cat.title}
        </div>
        <h1>${cat.title}</h1>
        <p>${cat.fullDesc}</p>
      </div>

      <div class="tabs">
        <button class="tab-btn active" data-tab="videos"><span class="tab-icon">▶</span> YouTube</button>
        <button class="tab-btn" data-tab="platforms"><span class="tab-icon">🌐</span> Platforms</button>
        <button class="tab-btn" data-tab="roadmap"><span class="tab-icon">🗺️</span> Roadmap</button>
        <button class="tab-btn" data-tab="notes"><span class="tab-icon">📝</span> Key Notes</button>
        <button class="tab-btn" data-tab="quiz"><span class="tab-icon">🎯</span> Quiz</button>
      </div>

      <!-- VIDEOS -->
      <div class="tab-content" data-tab="videos" style="display:none">
        <div class="videos-grid">
          ${cat.videos.map(v => `
            <a href="${v.url}" target="_blank" rel="noopener" class="video-card">
              <div class="video-thumb">
                <img src="${v.thumb}" alt="${v.title}" loading="lazy"
                     onerror="this.style.display='none'">
                <div class="play-btn">
                  <svg viewBox="0 0 44 44" fill="none">
                    <circle cx="22" cy="22" r="22" fill="rgba(0,0,0,0.4)"/>
                    <path d="M18 15l12 7-12 7V15z" fill="white"/>
                  </svg>
                </div>
              </div>
              <div class="video-info">
                <h3>${v.title}</h3>
                <div class="video-meta">
                  <span>${v.channel}</span>
                  <span>·</span>
                  <span>${v.duration}</span>
                  <span style="margin-left:auto">
                    <span class="video-level" style="${levelColor(v.level)}">${v.level}</span>
                  </span>
                </div>
              </div>
            </a>
          `).join('')}
        </div>
      </div>

      <!-- PLATFORMS -->
      <div class="tab-content" data-tab="platforms" style="display:none">
        <div class="platforms-grid">
          ${cat.platforms.map(p => `
            <a href="${p.url}" target="_blank" rel="noopener" class="platform-card">
              <div class="platform-logo">${p.logo}</div>
              <div class="platform-info">
                <h3>${p.name}</h3>
                <p>${p.desc}</p>
                <div class="platform-tags">
                  ${p.tags.map(t => `<span class="platform-tag">${t}</span>`).join('')}
                </div>
              </div>
            </a>
          `).join('')}
        </div>
      </div>

      <!-- ROADMAP -->
      <div class="tab-content" data-tab="roadmap" style="display:none">
        <div class="roadmap">
          ${cat.roadmap.map((phase, i) => `
            <div class="roadmap-phase">
              <div class="phase-header">
                <span class="phase-num">${phase.phase}</span>
                <span class="phase-title">${phase.title}</span>
                <span class="phase-duration">${phase.duration}</span>
              </div>
              <div class="phase-body">
                <ul class="phase-items">
                  ${phase.items.map(item => `<li>${item}</li>`).join('')}
                </ul>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- NOTES -->
      <div class="tab-content" data-tab="notes" style="display:none">
        <div class="notes-grid">
          ${cat.notes.map(note => `
            <div class="note-card">
              <span class="note-icon">${note.icon}</span>
              <h3>${note.title}</h3>
              <p>${note.body}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- QUIZ -->
      <div class="tab-content" data-tab="quiz" style="display:none">
        <div class="quiz-container">
          <div class="quiz-header">
            <h2>Test your ${cat.title} knowledge</h2>
            <p>${cat.quiz.length} questions · Pick the best answer for each</p>
          </div>
          <div id="quiz-body"></div>
        </div>
      </div>
    </main>
  `;
}
