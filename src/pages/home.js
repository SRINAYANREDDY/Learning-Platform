export function renderHome(categories) {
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
    </nav>

    <main class="home">
      <section class="hero">
        <div class="hero-badge">✦ Your Tech Learning Hub</div>
        <h1>Master the skills that<br><em>shape the future</em></h1>
        <p>Curated learning paths with videos, platforms, roadmaps, and quizzes for every tech domain.</p>
      </section>

      <div class="section-label">Choose your domain</div>
      <div class="categories-grid">
        ${categories.map(cat => `
          <div class="category-card" data-id="${cat.id}" style="--cat-color: ${cat.color}">
            <div class="cat-icon">${cat.icon}</div>
            <div class="cat-title">${cat.title}</div>
            <div class="cat-desc">${cat.desc}</div>
            <div class="cat-tags">
              ${cat.tags.map(t => `<span class="tag">${t}</span>`).join('')}
            </div>
            <div class="cat-arrow">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
                <path d="M3 7h8M7 3l4 4-4 4"/>
              </svg>
            </div>
          </div>
        `).join('')}
      </div>
    </main>
  `;
}
