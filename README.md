# LearnPath – Tech Learning Platform

A clean, professional learning platform with 6 tech domains.

## Features
- 6 Categories: Web Dev, Cloud, Data Science, AI/ML, Cyber Security, Startups
- Each category has:
  - 📺 YouTube videos with thumbnails
  - 🌐 Online platform links
  - 🗺️ Step-by-step roadmap
  - 📝 Key concept notes
  - 🎯 Interactive quiz

## How to Run

### Option 1: VS Code Live Server (Recommended)
1. Open the folder in VS Code
2. Install the "Live Server" extension
3. Right-click `index.html` → "Open with Live Server"

### Option 2: Python HTTP Server
```bash
cd learning-platform
python -m http.server 3000
# Open http://localhost:3000
```

### Option 3: Node.js (npx serve)
```bash
cd learning-platform
npx serve .
```

## Tech Stack
- Vanilla HTML, CSS, JavaScript (ES Modules)
- No build tools required
- Google Fonts (Syne + DM Sans)

## Project Structure
```
learning-platform/
├── index.html
├── src/
│   ├── main.js          # Router & app logic
│   ├── styles/
│   │   └── main.css     # All styles
│   ├── data/
│   │   └── categories.js # All content data
│   └── pages/
│       ├── home.js      # Home page renderer
│       └── detail.js    # Detail page renderer
└── README.md
```

## Resume Description
```
LearnPath – Tech Learning Platform | HTML, CSS, JavaScript
• Built a multi-category learning platform with 6 tech domains
• Features YouTube resources, platform links, roadmaps, key notes, and interactive quizzes
• Implemented SPA-style routing without frameworks using ES modules
• Responsive, dark-themed UI with smooth animations
GitHub: github.com/... | Live: vercel.app/...
```
