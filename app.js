// app.js - Nobel Prize Digital Exhibition Logic Controller

// Gallery Data Definitions - Nobel Prize Related Images
// Using local images + reliable Picsum/Unsplash seeds for Nobel-themed visuals
const GALLERY_DATA = [
  {
    category: "ceremonies",
    img: "https://images.unsplash.com/photo-1608222351212-18fe0ec7b13b?w=800&q=80",
    caption: "The Nobel Prize Gold Medal — awarded annually since 1901"
  },
  {
    category: "historical",
    img: "images/einstein.png",
    caption: "Albert Einstein — Nobel Prize in Physics 1921"
  },
  {
    category: "historical",
    img: "images/marie_curie.png",
    caption: "Marie Curie — Two-time Nobel Laureate (Physics 1903, Chemistry 1911)"
  },
  {
    category: "discoveries",
    img: "https://images.unsplash.com/photo-1507668077129-56e32842fceb?w=800&q=80",
    caption: "DNA Double Helix — Watson & Crick won Nobel Prize in Medicine 1962"
  },
  {
    category: "ceremonies",
    img: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80",
    caption: "Nobel Prize Diploma — hand-crafted artwork presented at the ceremony"
  },
  {
    category: "historical",
    img: "images/mlk.png",
    caption: "Martin Luther King Jr. — Nobel Peace Prize 1964 for Civil Rights"
  },
  {
    category: "ceremonies",
    img: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
    caption: "Nobel Prize Ceremony — Grand Concert Hall, Stockholm"
  },
  {
    category: "discoveries",
    img: "images/malala.png",
    caption: "Malala Yousafzai — Nobel Peace Prize 2014, youngest laureate ever"
  },
  {
    category: "discoveries",
    img: "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=800&q=80",
    caption: "Medical Research — Nobel Prize in Physiology or Medicine"
  },
  {
    category: "historical",
    img: "https://images.unsplash.com/photo-1532094349884-543559872c1b?w=800&q=80",
    caption: "Physics Research — Nobel Prize discoveries that changed science"
  },
  {
    category: "ceremonies",
    img: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80",
    caption: "Nobel Banquet — Grand celebration in Stockholm City Hall's Blue Hall"
  },
  {
    category: "discoveries",
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    caption: "The Transistor — John Bardeen's Nobel Prize invention, spark of computers (UK)"
  },
  {
    category: "historical",
    img: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80",
    caption: "Chemistry Nobel — Ernest Rutherford discovered the atomic nucleus (UK)"
  },
  {
    category: "discoveries",
    img: "https://images.unsplash.com/photo-1416339684178-3a239570f315?w=800&q=80",
    caption: "Peace & Literature — Nobel Prizes celebrating humanity"
  },
  {
    category: "historical",
    img: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=800&q=80",
    caption: "The Nobel Foundation Library — Archive of humanity's greatest minds"
  },
  {
    category: "ceremonies",
    img: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=800&q=80",
    caption: "Nobel Week — Annual celebrations in Stockholm and Oslo"
  }
];

// App State Management
const STATE = {
  currentTab: "winners", // winners or nominations
  filters: {
    search: "",
    category: "all",
    yearRange: "all"
  },
  activeVideoId: "vid-nobel-story"
};

// Global Initializer
window.addEventListener("DOMContentLoaded", () => {
  init();
});

function init() {
  setupNavigation();
  setupHashRouter();
  hideLoaderInitially();
}

function showLoader() {
  const loader = document.getElementById("loading-overlay");
  if (loader) {
    loader.style.opacity = "1";
    loader.style.pointerEvents = "auto";
  }
}

function hideLoader() {
  const loader = document.getElementById("loading-overlay");
  if (loader) {
    setTimeout(() => {
      loader.style.opacity = "0";
      loader.style.pointerEvents = "none";
    }, 400); // Smooth fade out
  }
}

function hideLoaderInitially() {
  // Hide loader once app is mounted
  setTimeout(() => {
    hideLoader();
  }, 800);
}

// Navigation & Hamburger Toggles
function setupNavigation() {
  const toggleBtn = document.getElementById("mobile-toggle");
  const navMenu = document.getElementById("nav-menu");

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener("click", () => {
      navMenu.classList.toggle("open");
      const isOpen = navMenu.classList.contains("open");
      toggleBtn.innerHTML = isOpen ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
    });
  }

  // Close nav on click of links in mobile
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      if (navMenu && navMenu.classList.contains("open")) {
        navMenu.classList.remove("open");
        toggleBtn.innerHTML = '<i class="fas fa-bars"></i>';
      }
    });
  });
}

// SPA Hash Router
function setupHashRouter() {
  window.addEventListener("hashchange", handleRouting);
  // Initial navigation
  handleRouting();
}

function handleRouting() {
  showLoader();
  const rawHash = window.location.hash;
  const hash = rawHash || "#/home";
  
  // Highlight Active Link
  document.querySelectorAll(".nav-link").forEach(link => {
    const linkHref = link.getAttribute("href");
    if (linkHref === hash) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  const appContent = document.getElementById("app-content");
  appContent.innerHTML = ""; // Clear content

  // Routing Map
  setTimeout(() => {
    switch (hash) {
      case "#/home":
        renderHome(appContent);
        break;
      case "#/about":
        renderAbout(appContent);
        break;
      case "#/gallery":
        renderGallery(appContent);
        break;
      case "#/categories":
        renderCategories(appContent);
        break;
      case "#/faq":
        renderFAQ(appContent);
        break;
      case "#/sitemap":
        renderSitemap(appContent);
        break;
      case "#/contact":
        renderContact(appContent);
        break;
      default:
        renderHome(appContent);
    }
    window.scrollTo(0, 0);
    hideLoader();
  }, 300);
}

// Render Pages
function renderHome(container) {
  // Select random famous laureate for "Laureate of the Day"
  const lotd = NOBEL_DATA.laureates[Math.floor(Math.random() * NOBEL_DATA.laureates.length)];
  
  container.innerHTML = `
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="hero-medal-bg">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100%" height="100%">
          <circle cx="50" cy="50" r="48" fill="none" stroke="#d4af37" stroke-width="0.5" opacity="0.3"/>
          <text x="50" y="55" font-family="serif" font-size="24" fill="#d4af37" text-anchor="middle" opacity="0.2">N</text>
        </svg>
      </div>
      <div class="container animate-fade-in-up">
        <p class="hero-tagline">To the greatest benefit of mankind</p>
        <h1 class="hero-title">Honoring Innovations, Discoveries, and Peace</h1>
        <p class="hero-description">Explore the legacy of Alfred Nobel and the visionaries who shaped our modern understanding of physics, chemistry, medicine, literature, peace, and economics.</p>
        <div class="hero-buttons">
          <a href="#/gallery" class="btn btn-primary">Explore Gallery</a>
          <a href="#/about" class="btn btn-secondary">About the Prize</a>
        </div>

        <!-- Stats Counter (Dynamic Count Up) -->
        <div class="stats-banner">
          <div class="stat-item">
            <div class="stat-number" data-target="1901">0</div>
            <div class="stat-label">Inception Year</div>
          </div>
          <div class="stat-item">
            <div class="stat-number" data-target="6">0</div>
            <div class="stat-label">Categories</div>
          </div>
          <div class="stat-item">
            <div class="stat-number" data-target="1000+">0</div>
            <div class="stat-label">Total Awards</div>
          </div>
          <div class="stat-item">
            <div class="stat-number" data-target="11.5M">0</div>
            <div class="stat-label">SEK Prize Worth</div>
          </div>
        </div>
      </div>
    </section>

    <!-- About Alfred Nobel Briefing -->
    <section class="about-section section-padding">
      <div class="container">
        <div class="about-grid">
          <div class="about-content">
            <h3>Alfred Nobel's Lasting Legacy</h3>
            <p>The Nobel Prize is not merely an accolade of achievement; it is a manifestation of Alfred Nobel's wish to turn his explosive legacy into a beacon of human progress. Following his death in 1896, his grand will shocked Sweden by committing the bulk of his industrial wealth to fund annual awards.</p>
            <p>Administered by the Nobel Foundation in Stockholm and awarded by prestigious Swedish and Norwegian committees, it remains the pinnacle of international recognition, celebrating the best scientific breakthroughs and humanistic achievements.</p>
            <a href="#/about" class="btn btn-secondary" style="margin-top: 1rem;">Learn more about us</a>
          </div>
          <div class="about-graphics">
            <div class="graphic-card">
              <i class="fas fa-scroll"></i>
              <h4>The Will</h4>
              <p>Signed in 1895, dedicating 94% of his fortunes to science and peace.</p>
            </div>
            <div class="graphic-card">
              <i class="fas fa-award"></i>
              <h4>Prestige</h4>
              <p>Universally regarded as the most prestigious prize in the respective fields.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Laureate of the Day -->
    <section class="lotd-section section-padding" style="background-color: var(--bg-primary);">
      <div class="container">
        <h2 class="section-title">Laureate of the <span>Day</span></h2>
        <p class="section-subtitle">Highlighting exceptional individuals who revolutionized science, culture, or society.</p>
        
        <div class="lotd-container glass-panel">
          <div class="lotd-image-wrap">
            <span class="lotd-badge">Spotlight</span>
            ${lotd.image ? `<img src="${lotd.image}" alt="${lotd.name}">` : `
              <div class="lotd-svg-placeholder">
                <i class="fas ${getCategoryIcon(lotd.category)}" style="font-size: 5rem; color: var(--accent-gold); opacity: 0.6;"></i>
              </div>
            `}
          </div>
          <div class="lotd-content">
            <p class="lotd-quote">"${lotd.motivation}"</p>
            <h3 class="lotd-name">${lotd.name}</h3>
            <div class="lotd-meta">${lotd.year} | Nobel Prize in ${getCategoryName(lotd.category)}</div>
            <p class="lotd-text">${lotd.brief}</p>
            <button class="btn btn-primary" onclick="openLaureateModal('${lotd.id}')">Read Full Career Brief</button>
          </div>
        </div>
      </div>
    </section>
  `;
  
  // Trigger stat counter animations
  setTimeout(animateCounters, 100);
}

function renderHistory(container) {
  let timelineHTML = "";
  NOBEL_DATA.history.details.forEach(detail => {
    timelineHTML += `
      <div class="timeline-item">
        <div class="timeline-badge"></div>
        <div class="timeline-card">
          <div class="timeline-year">${detail.year}</div>
          <h3 class="timeline-title">${detail.title}</h3>
          <p class="timeline-desc">${detail.content}</p>
        </div>
      </div>
    `;
  });

  container.innerHTML = `
    <section class="section-padding">
      <div class="container animate-fade-in-up">
        <h1 class="section-title">The Origin of the <span>Nobel Prize</span></h1>
        <p class="section-subtitle">How a Swedish industrialist transformed his fortune into the world's most celebrated legacy.</p>
        
        <div class="glass-panel" style="margin-bottom: 4rem;">
          <div style="display: grid; grid-template-columns: 1fr 2fr; gap: 3rem; align-items: center;">
            <div style="text-align: center;">
              <i class="fas fa-history" style="font-size: 6rem; color: var(--accent-gold);"></i>
              <h3 style="font-family: var(--font-serif); font-size: 1.8rem; margin-top: 1.5rem;">Established 1895</h3>
            </div>
            <div>
              <h3 style="font-family: var(--font-serif); font-size: 1.8rem; color: var(--accent-gold); margin-bottom: 1rem;">Alfred Nobel's Will</h3>
              <p style="color: var(--text-secondary); margin-bottom: 1rem;">${NOBEL_DATA.history.description}</p>
              <p style="color: var(--text-secondary);">Alfred Nobel spent his life inventing explosives and building weapons manufacturing businesses. When his brother Ludvig died in Cannes, a French newspaper mistakenly printed Alfred's obituary instead, condemning him for inventing dynamite. The shock of reading his legacy as a force of destruction motivated him to rewrite his will and dedicate his wealth to progress, medicine, and human fraternity.</p>
            </div>
          </div>
        </div>

        <h2 class="section-title">Historical <span>Timeline</span></h2>
        <p class="section-subtitle">Key dates in the establishment and growth of the Nobel Foundation.</p>
        
        <div class="timeline">
          ${timelineHTML}
        </div>
      </div>
    </section>
  `;
}

function renderCategories(container) {
  let gridHTML = "";
  NOBEL_DATA.categories.forEach(cat => {
    gridHTML += `
      <div class="category-card glass-panel" onclick="openCategoryModal('${cat.id}')">
        <div class="category-icon-wrap">
          <i class="fas ${cat.icon}"></i>
        </div>
        <h3>${cat.name}</h3>
        <p>${cat.description.substring(0, 100)}...</p>
        <div class="category-meta">
          <span>Awarded since: ${cat.established}</span>
          <i class="fas fa-chevron-right" style="font-size: 0.8rem;"></i>
        </div>
      </div>
    `;
  });

  container.innerHTML = `
    <section class="section-padding">
      <div class="container animate-fade-in-up">
        <h1 class="section-title">Nobel Prize <span>Fields</span></h1>
        <p class="section-subtitle">Detailed briefs about the six distinct domains of human genius recognized by Alfred Nobel's Foundation.</p>
        
        <div class="categories-grid">
          ${gridHTML}
        </div>
      </div>
    </section>
  `;
}

function renderWinners(container) {
  container.innerHTML = `
    <section class="section-padding">
      <div class="container animate-fade-in-up">
        <h1 class="section-title">Winners & <span>Nominations</span></h1>
        <p class="section-subtitle">Search, filter, and explore Nobel Laureates, their career achievements, and public historical nomination records.</p>
        
        <div class="dashboard-wrapper">
          <div class="dashboard-tabs">
            <button class="tab-btn ${STATE.currentTab === "winners" ? "active" : ""}" id="tab-winners" onclick="switchDashboardTab('winners')">Laureates</button>
            <button class="tab-btn ${STATE.currentTab === "nominations" ? "active" : ""}" id="tab-nominations" onclick="switchDashboardTab('nominations')">Historical Nominations</button>
          </div>

          <!-- Filter Toolbar -->
          <div class="filter-bar">
            <div class="input-group">
              <i class="fas fa-search"></i>
              <input type="text" id="filter-search" class="filter-input" placeholder="Search by name, country, key details..." value="${STATE.filters.search}" oninput="updateFilters()">
            </div>
            
            <select id="filter-category" class="filter-select" onchange="updateFilters()">
              <option value="all" ${STATE.filters.category === "all" ? "selected" : ""}>All Categories</option>
              ${NOBEL_DATA.categories.map(c => `<option value="${c.id}" ${STATE.filters.category === c.id ? "selected" : ""}>${c.name}</option>`).join('')}
            </select>

            <select id="filter-era" class="filter-select" onchange="updateFilters()">
              <option value="all" ${STATE.filters.yearRange === "all" ? "selected" : ""}>All Eras</option>
              <option value="early" ${STATE.filters.yearRange === "early" ? "selected" : ""}>1901 - 1950</option>
              <option value="mid" ${STATE.filters.yearRange === "mid" ? "selected" : ""}>1951 - 1999</option>
              <option value="modern" ${STATE.filters.yearRange === "modern" ? "selected" : ""}>2000 - Present</option>
            </select>

            <button class="btn-reset" onclick="resetFilters()">Reset</button>
          </div>

          <!-- Results Container -->
          <div id="dashboard-results"></div>
        </div>
      </div>
    </section>
  `;

  renderFilteredResults();
}

function renderFilteredResults() {
  const resultsContainer = document.getElementById("dashboard-results");
  if (!resultsContainer) return;

  const searchVal = STATE.filters.search.toLowerCase().trim();
  const catVal = STATE.filters.category;
  const eraVal = STATE.filters.yearRange;

  if (STATE.currentTab === "winners") {
    // Filter Winners
    let filtered = NOBEL_DATA.laureates.filter(l => {
      // Search text matches name, country, motivation, or bio
      const matchesSearch = !searchVal || 
        l.name.toLowerCase().includes(searchVal) || 
        l.country.toLowerCase().includes(searchVal) || 
        l.motivation.toLowerCase().includes(searchVal) ||
        l.brief.toLowerCase().includes(searchVal);

      // Category matches
      const matchesCat = catVal === "all" || l.category === catVal;

      // Era matches
      let matchesEra = true;
      if (eraVal === "early") matchesEra = l.year >= 1901 && l.year <= 1950;
      else if (eraVal === "mid") matchesEra = l.year >= 1951 && l.year <= 1999;
      else if (eraVal === "modern") matchesEra = l.year >= 2000;

      return matchesSearch && matchesCat && matchesEra;
    });

    // Sort: Newest first
    filtered.sort((a, b) => b.year - a.year);

    if (filtered.length === 0) {
      resultsContainer.innerHTML = `
        <div style="text-align: center; padding: 4rem 0; color: var(--text-secondary);">
          <i class="fas fa-box-open" style="font-size: 3rem; color: var(--accent-gold); margin-bottom: 1.5rem;"></i>
          <h3>No Laureates Found</h3>
          <p>Try clearing filters or searching for something else.</p>
        </div>
      `;
      return;
    }

    let cardsHTML = `<div class="laureates-grid">`;
    filtered.forEach(l => {
      const cardImage = l.image 
        ? `<div class="laureate-card-img"><img src="${l.image}" alt="${l.name}"></div>` 
        : `<div class="laureate-card-svg-placeholder"><i class="fas ${getCategoryIcon(l.category)}"></i></div>`;

      cardsHTML += `
        <div class="laureate-card glass-panel animate-fade-in" style="padding: 0; overflow: hidden;">
          ${cardImage}
          <div style="padding: 2rem; display: flex; flex-direction: column; flex-grow: 1;">
            <div class="laureate-header">
              <span class="laureate-category">
                <i class="fas ${getCategoryIcon(l.category)}"></i> ${getCategoryName(l.category)}
              </span>
              <span class="laureate-year">${l.year}</span>
            </div>
            <h3 class="laureate-name">${l.name}</h3>
            <div class="laureate-country"><i class="fas fa-map-marker-alt" style="margin-right: 0.3rem;"></i> ${l.country}</div>
            <p class="laureate-motivation">"${l.motivation}"</p>
            <div class="laureate-footer" style="margin-top: auto;">
              <button class="btn-brief" onclick="openLaureateModal('${l.id}')">
                Career Brief <i class="fas fa-arrow-right"></i>
              </button>
            </div>
          </div>
        </div>
      `;
    });
    cardsHTML += `</div>`;
    resultsContainer.innerHTML = cardsHTML;

  } else {
    // Filter Nominations
    let filtered = NOBEL_DATA.nominations.filter(n => {
      const matchesSearch = !searchVal || 
        n.nominee.toLowerCase().includes(searchVal) || 
        n.nominator.toLowerCase().includes(searchVal) || 
        n.note.toLowerCase().includes(searchVal);

      const matchesCat = catVal === "all" || n.category === catVal;

      let matchesEra = true;
      if (eraVal === "early") matchesEra = n.year >= 1901 && n.year <= 1950;
      else if (eraVal === "mid") matchesEra = n.year >= 1951 && n.year <= 1999;
      else if (eraVal === "modern") matchesEra = n.year >= 2000;

      return matchesSearch && matchesCat && matchesEra;
    });

    let resultsHTML = `
      <!-- Secrecy Warning -->
      <div class="info-card-gold animate-fade-in">
        <i class="fas fa-user-secret"></i>
        <div>
          <p><strong>The 50-Year Secrecy Rule:</strong> The Nobel Foundation strictly prohibits publishing nomination lists, deliberations, or statements before a 50-year period has elapsed. Only historical nominations up to <strong>1975</strong> are currently open for public inspection. Shown below are verified historical nomination campaigns.</p>
        </div>
      </div>
    `;

    if (filtered.length === 0) {
      resultsHTML += `
        <div style="text-align: center; padding: 4rem 0; color: var(--text-secondary);">
          <i class="fas fa-box-open" style="font-size: 3rem; color: var(--accent-gold); margin-bottom: 1.5rem;"></i>
          <h3>No Nomination Records Found</h3>
          <p>Try clearing filters or search variables.</p>
        </div>
      `;
      resultsContainer.innerHTML = resultsHTML;
      return;
    }

    resultsHTML += `<div class="laureates-grid">`;
    filtered.forEach(n => {
      resultsHTML += `
        <div class="laureate-card nomination-card glass-panel animate-fade-in">
          <div class="nomination-header">
            <span class="laureate-category">
              <i class="fas ${getCategoryIcon(n.category)}"></i> ${getCategoryName(n.category)}
            </span>
            <span class="laureate-year">${n.year}</span>
          </div>
          <h3 class="nominee-name">${n.nominee}</h3>
          <div class="nomination-nominator"><strong>Nominated by:</strong> ${n.nominator}</div>
          <p class="nomination-note">"${n.note}"</p>
          <div class="laureate-footer" style="border-top: none; padding-top: 0; margin-top: 1rem;">
            <span style="font-size: 0.8rem; background-color: rgba(255,255,255,0.05); padding: 0.3rem 0.6rem; border-radius: 4px; color: var(--text-secondary); border: 1px solid var(--border-color);">
              Result: ${n.result}
            </span>
          </div>
        </div>
      `;
    });
    resultsHTML += `</div>`;
    resultsContainer.innerHTML = resultsHTML;
  }
}

function switchDashboardTab(tab) {
  STATE.currentTab = tab;
  const tabWin = document.getElementById("tab-winners");
  const tabNom = document.getElementById("tab-nominations");
  
  if (tabWin && tabNom) {
    if (tab === "winners") {
      tabWin.classList.add("active");
      tabNom.classList.remove("active");
    } else {
      tabNom.classList.add("active");
      tabWin.classList.remove("active");
    }
  }
  renderFilteredResults();
}

function updateFilters() {
  const searchInput = document.getElementById("filter-search");
  const catSelect = document.getElementById("filter-category");
  const eraSelect = document.getElementById("filter-era");

  if (searchInput && catSelect && eraSelect) {
    STATE.filters.search = searchInput.value;
    STATE.filters.category = catSelect.value;
    STATE.filters.yearRange = eraSelect.value;
  }
  renderFilteredResults();
}

function resetFilters() {
  STATE.filters.search = "";
  STATE.filters.category = "all";
  STATE.filters.yearRange = "all";

  const searchInput = document.getElementById("filter-search");
  const catSelect = document.getElementById("filter-category");
  const eraSelect = document.getElementById("filter-era");

  if (searchInput && catSelect && eraSelect) {
    searchInput.value = "";
    catSelect.value = "all";
    eraSelect.value = "all";
  }
  renderFilteredResults();
}

function renderNewsEvents(container) {
  let newsHTML = "";
  NOBEL_DATA.news.forEach(item => {
    newsHTML += `
      <div class="news-card glass-panel">
        <div class="news-date">${item.date}</div>
        <h3 class="news-title">${item.title}</h3>
        <p class="news-summary">${item.summary}</p>
        <p style="color: var(--text-muted); font-size: 0.9rem; line-height: 1.6; display: none;" id="content-${item.id}">
          ${item.content}
        </p>
        <button class="btn-read-more" onclick="toggleNewsExpanded('${item.id}', this)">
          <span>Read Full Article</span> <i class="fas fa-plus" style="font-size: 0.8rem;"></i>
        </button>
      </div>
    `;
  });

  let eventsHTML = "";
  NOBEL_DATA.events.forEach(evt => {
    // Extract date details
    const dateParts = evt.date.split(" ");
    const month = dateParts[0].substring(0, 3);
    const day = dateParts[1].replace(",", "");
    
    eventsHTML += `
      <div class="event-card">
        <div class="event-date-box">
          <span class="event-day">${day}</span>
          <span class="event-month">${month}</span>
        </div>
        <div class="event-details">
          <div class="event-meta"><i class="far fa-clock"></i> ${evt.time} | <i class="fas fa-map-marker-alt"></i> ${evt.location}</div>
          <h4 class="event-title">${evt.title}</h4>
          <p class="event-desc">${evt.description}</p>
        </div>
      </div>
    `;
  });

  container.innerHTML = `
    <section class="section-padding">
      <div class="container animate-fade-in-up">
        <h1 class="section-title">News & <span>Nobel Events</span></h1>
        <p class="section-subtitle">Stay updated with developments inside the Nobel Foundation and upcoming award schedules.</p>
        
        <div class="news-events-grid">
          <!-- News Feed -->
          <div>
            <h2 style="font-family: var(--font-serif); font-size: 2rem; margin-bottom: 2rem; color: var(--accent-gold); display: flex; align-items: center; gap: 0.75rem;">
              <i class="far fa-newspaper"></i> Latest Press Releases
            </h2>
            <div class="news-list">
              ${newsHTML}
            </div>
          </div>

          <!-- Events Sidebar -->
          <div class="events-sidebar">
            <h3><i class="far fa-calendar-alt" style="margin-right: 0.5rem; color: var(--accent-gold);"></i> Nobel Week 2026 Schedule</h3>
            <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 1.5rem;">Official presentations in Stockholm & Oslo occurring annually in December.</p>
            ${eventsHTML}
          </div>
        </div>
      </div>
    </section>
  `;
}

function toggleNewsExpanded(id, btnEl) {
  const textEl = document.getElementById(`content-${id}`);
  if (textEl) {
    const isHidden = textEl.style.display === "none" || !textEl.style.display;
    if (isHidden) {
      textEl.style.display = "block";
      textEl.style.marginTop = "1rem";
      textEl.style.marginBottom = "1rem";
      btnEl.querySelector("span").textContent = "Collapse Article";
      btnEl.querySelector("i").className = "fas fa-minus";
    } else {
      textEl.style.display = "none";
      btnEl.querySelector("span").textContent = "Read Full Article";
      btnEl.querySelector("i").className = "fas fa-plus";
    }
  }
}

function renderGallery(container) {
  let galleryHTML = "";
  GALLERY_DATA.forEach((item, index) => {
    galleryHTML += `
      <div class="gallery-item animate-fade-in" data-cat="${item.category}" onclick="openLightbox(${index})">
        <img src="${item.img}" alt="${item.caption}">
        <div class="gallery-overlay">
          <span class="gallery-cat">${item.category}</span>
          <h4 class="gallery-caption">${item.caption}</h4>
        </div>
      </div>
    `;
  });

  container.innerHTML = `
    <section class="section-padding">
      <div class="container animate-fade-in-up">
        <h1 class="section-title">Media <span>Gallery</span></h1>
        <p class="section-subtitle">Visual highlights of historic award ceremonies, laureate portraits, and major scientific breakthroughs.</p>
        
        <div class="gallery-filter">
          <button class="tab-btn active" onclick="filterGallery('all', this)">All Media</button>
          <button class="tab-btn" onclick="filterGallery('ceremonies', this)">Ceremonies</button>
          <button class="tab-btn" onclick="filterGallery('historical', this)">Historical</button>
          <button class="tab-btn" onclick="filterGallery('discoveries', this)">Discoveries</button>
        </div>

        <div class="gallery-grid" id="gallery-grid-element">
          ${galleryHTML}
        </div>
      </div>
    </section>

    <!-- Lightbox Element -->
    <div class="lightbox-modal" id="lightbox-modal" onclick="closeLightbox()">
      <div class="lightbox-content" onclick="event.stopPropagation()">
        <button class="lightbox-close" onclick="closeLightbox()"><i class="fas fa-times"></i></button>
        <img class="lightbox-img" id="lightbox-img" src="" alt="">
        <div class="lightbox-caption" id="lightbox-caption"></div>
      </div>
    </div>
  `;
}

function filterGallery(category, buttonEl) {
  // Toggle Active State
  const buttons = buttonEl.parentElement.querySelectorAll(".tab-btn");
  buttons.forEach(btn => btn.classList.remove("active"));
  buttonEl.classList.add("active");

  const items = document.querySelectorAll(".gallery-item");
  items.forEach(item => {
    const itemCat = item.getAttribute("data-cat");
    if (category === "all" || itemCat === category) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
}

function openLightbox(index) {
  const item = GALLERY_DATA[index];
  const modal = document.getElementById("lightbox-modal");
  const img = document.getElementById("lightbox-img");
  const caption = document.getElementById("lightbox-caption");

  if (modal && img && caption) {
    img.src = item.img;
    caption.textContent = item.caption;
    modal.style.display = "flex";
    document.body.style.overflow = "hidden"; // Disable scroll
  }
}

function closeLightbox() {
  const modal = document.getElementById("lightbox-modal");
  if (modal) {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
  }
}

function renderFAQ(container) {
  let faqHTML = "";
  NOBEL_DATA.faqs.forEach((faq, index) => {
    faqHTML += `
      <div class="faq-item">
        <div class="faq-header" onclick="toggleFAQ(${index}, this)">
          <h3 class="faq-question">${faq.q}</h3>
          <span class="faq-icon"><i class="fas fa-chevron-down"></i></span>
        </div>
        <div class="faq-answer-wrapper" id="faq-wrapper-${index}">
          <div class="faq-answer">
            <p>${faq.a}</p>
          </div>
        </div>
      </div>
    `;
  });

  container.innerHTML = `
    <section class="section-padding">
      <div class="container animate-fade-in-up">
        <h1 class="section-title">Frequently Asked <span>Questions</span></h1>
        <p class="section-subtitle">Learn details about the nomination process, selections, rules, and history of the Nobel Foundation.</p>
        
        <div class="faq-container">
          ${faqHTML}
        </div>
      </div>
    </section>
  `;
}

function toggleFAQ(index, headerEl) {
  const faqItem = headerEl.parentElement;
  const wrapper = document.getElementById(`faq-wrapper-${index}`);
  
  if (faqItem && wrapper) {
    const isActive = faqItem.classList.contains("active");
    
    // Close other FAQs
    document.querySelectorAll(".faq-item").forEach(item => {
      item.classList.remove("active");
    });
    document.querySelectorAll(".faq-answer-wrapper").forEach(wrap => {
      wrap.style.maxHeight = "0";
    });

    if (!isActive) {
      faqItem.classList.add("active");
      // Calculate true height
      const childHeight = wrapper.querySelector(".faq-answer").offsetHeight;
      wrapper.style.maxHeight = childHeight + "px";
    }
  }
}

function renderSitemap(container) {
  container.innerHTML = `
    <section class="section-padding">
      <div class="container animate-fade-in-up">
        <h1 class="section-title">Site <span>Map</span></h1>
        <p class="section-subtitle">A structural overview of all sections and topics available on the Nobel Prize Digital Exhibition.</p>
        
        <div class="sitemap-wrapper">
          <div class="sitemap-tree">
            <!-- Main Navigation -->
            <div class="sitemap-branch">
              <h3><i class="fas fa-compass"></i> Main Pages</h3>
              <ul>
                <li><a href="#/home">Home &mdash; Exhibition Landing</a></li>
                <li><a href="#/about">About &mdash; Nobel Foundation & Mission</a></li>
                <li><a href="#/gallery">Gallery &mdash; Media & Photo Archive</a></li>
                <li><a href="#/categories">Categories &mdash; Award Fields</a></li>
                <li><a href="#/sitemap">Sitemap &mdash; This Page</a></li>
                <li><a href="#/faq">FAQs &mdash; Frequently Asked Questions</a></li>
                <li><a href="#/contact">Contact &mdash; Get in Touch</a></li>
              </ul>
            </div>

            <!-- Categories -->
            <div class="sitemap-branch">
              <h3><i class="fas fa-medal"></i> Award Categories</h3>
              <ul>
                ${NOBEL_DATA.categories.map(c => `
                  <li><a href="#/categories" onclick="openCategoryModal('${c.id}')">Nobel Prize in ${c.name}</a></li>
                `).join('')}
              </ul>
            </div>

            <!-- Gallery Sub-sections -->
            <div class="sitemap-branch">
              <h3><i class="fas fa-images"></i> Gallery Sections</h3>
              <ul>
                <li><a href="#/gallery">All Media</a></li>
                <li><a href="#/gallery">Ceremonies</a></li>
                <li><a href="#/gallery">Historical Archives</a></li>
                <li><a href="#/gallery">Scientific Discoveries</a></li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Location Map Section - UK -->
        <div class="sitemap-map-section">
          <h2 class="section-title" style="margin-top:3rem;margin-bottom:0.5rem;">Nobel Foundation <span>Location</span></h2>
          <p class="section-subtitle" style="margin-bottom:2rem;">Explore the key locations associated with the Nobel Prize across the world.</p>

          <!-- Single Map Grid -->
          <div class="sitemap-single-map" style="max-width: 800px; margin: 0 auto;">
            <div class="sitemap-map-card">
              <div class="sitemap-map-card-header">
                <i class="fab fa-british-pound-sign" style="font-family: var(--font-sans);">£</i>
                <div>
                  <h3>London, United Kingdom</h3>
                  <p>The Royal Society — Carlton House Terrace, London SW1Y 5AG</p>
                </div>
              </div>
              <div class="sitemap-map-frame">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2483.7185699488764!2d-0.13283!3d51.50612!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604cbf399e7df%3A0x5c6b7ce8c5f63cf7!2sThe%20Royal%20Society!5e0!3m2!1sen!2suk!4v1718290000001"
                  width="100%"
                  height="350"
                  style="border:0;border-radius:12px;filter:grayscale(20%) contrast(1.05);"
                  allowfullscreen=""
                  loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"
                  title="The Royal Society London — UK Nobel Laureates hub">
                </iframe>
              </div>
              <div class="sitemap-map-info sitemap-map-info-3col">
                <div class="sitemap-map-info-card">
                  <i class="fas fa-map-marker-alt"></i>
                  <div>
                    <strong>Address</strong>
                    <span>Carlton House Terrace, London SW1Y 5AG, UK</span>
                  </div>
                </div>
                <div class="sitemap-map-info-card">
                  <i class="fas fa-subway"></i>
                  <div>
                    <strong>Nearest Tube</strong>
                    <span>Charing Cross / St. James's Park (5 min walk)</span>
                  </div>
                </div>
                <div class="sitemap-map-info-card">
                  <i class="fas fa-trophy"></i>
                  <div>
                    <strong>UK Nobel Laureates</strong>
                    <span>Over 130 Nobel Prizes awarded to UK residents</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  `;
}


function setCategoryFilter(catId) {
  STATE.filters.category = catId;
}

// Contact Page Controller
function renderContact(container) {
  container.innerHTML = `
    <section class="section-padding">
      <div class="container animate-fade-in-up">
        <h1 class="section-title">Contact <span>Us</span></h1>
        <p class="section-subtitle">Have a question about the Nobel Prize, nominations, or this exhibition? We'd love to hear from you.</p>

        <div class="contact-layout">

          <!-- Left: Info Cards -->
          <div class="contact-info-col">

            <div class="contact-info-card glass-panel">
              <div class="contact-info-icon"><i class="fas fa-map-marker-alt"></i></div>
              <div>
                <h4>Nobel Foundation</h4>
                <p>Sturegatan 14, SE-114 36<br>Stockholm, Sweden</p>
              </div>
            </div>

            <div class="contact-info-card glass-panel">
              <div class="contact-info-icon"><i class="fas fa-envelope"></i></div>
              <div>
                <h4>Email Address</h4>
                <p><a href="mailto:info@nobelprizexhibition.org" style="color:var(--accent-gold);">info@nobelprizexhibition.org</a></p>
              </div>
            </div>

            <div class="contact-info-card glass-panel">
              <div class="contact-info-icon"><i class="fas fa-phone-alt"></i></div>
              <div>
                <h4>Phone</h4>
                <p>+46 8 663 09 20</p>
              </div>
            </div>

            <div class="contact-info-card glass-panel">
              <div class="contact-info-icon"><i class="fas fa-clock"></i></div>
              <div>
                <h4>Office Hours</h4>
                <p>Monday – Friday: 09:00 – 17:00 CET</p>
              </div>
            </div>

            <!-- Social Links -->
            <div class="contact-socials glass-panel">
              <h4>Follow the Nobel Foundation</h4>
              <div class="contact-social-links">
                <a href="https://twitter.com/NobelPrize" target="_blank" aria-label="Twitter"><i class="fab fa-twitter"></i></a>
                <a href="https://facebook.com/nobelprize" target="_blank" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
                <a href="https://www.youtube.com/user/thenobelprize" target="_blank" aria-label="YouTube"><i class="fab fa-youtube"></i></a>
                <a href="https://linkedin.com" target="_blank" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
                <a href="https://instagram.com/nobelprize_org" target="_blank" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
              </div>
            </div>
          </div>

          <!-- Right: Contact Form -->
          <div class="contact-form-col glass-panel">
            <h3 style="font-family:var(--font-serif);font-size:1.8rem;color:var(--accent-gold);margin-bottom:0.5rem;">Send Us a Message</h3>
            <p style="color:var(--text-secondary);font-size:0.9rem;margin-bottom:2rem;">Fill in the form below and our team will respond within 2–3 working days.</p>

            <form id="contact-form" onsubmit="submitContactForm(event)">
              <div class="form-row">
                <div class="form-group">
                  <label for="contact-fname">First Name</label>
                  <input type="text" id="contact-fname" class="form-input" placeholder="Alfred" required>
                </div>
                <div class="form-group">
                  <label for="contact-lname">Last Name</label>
                  <input type="text" id="contact-lname" class="form-input" placeholder="Nobel" required>
                </div>
              </div>

              <div class="form-group">
                <label for="contact-email">Email Address</label>
                <input type="email" id="contact-email" class="form-input" placeholder="you@example.com" required>
              </div>

              <div class="form-group">
                <label for="contact-subject">Subject</label>
                <select id="contact-subject" class="form-input">
                  <option value="">Select a topic…</option>
                  <option value="general">General Inquiry</option>
                  <option value="nomination">Nomination Questions</option>
                  <option value="history">Historical Research</option>
                  <option value="media">Media & Press</option>
                  <option value="education">Educational Use</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div class="form-group">
                <label for="contact-message">Your Message</label>
                <textarea id="contact-message" class="form-input form-textarea" rows="5" placeholder="Write your message here…" required></textarea>
              </div>

              <button type="submit" class="btn btn-primary" style="width:100%;justify-content:center;font-size:1rem;">
                <i class="fas fa-paper-plane" style="margin-right:0.6rem;"></i> Send Message
              </button>
            </form>

            <!-- Success Banner (hidden) -->
            <div id="contact-success" style="display:none;margin-top:1.5rem;padding:1.25rem 1.5rem;background:rgba(212,175,55,0.12);border:1px solid var(--accent-gold);border-radius:12px;color:var(--accent-gold);text-align:center;">
              <i class="fas fa-check-circle" style="font-size:2rem;margin-bottom:0.5rem;display:block;"></i>
              <strong>Thank you!</strong> Your message has been received. We'll be in touch shortly.
            </div>
          </div>

        </div>
      </div>
    </section>
  `;
}

function submitContactForm(e) {
  e.preventDefault();
  const form = document.getElementById("contact-form");
  const success = document.getElementById("contact-success");
  if (form && success) {
    form.style.display = "none";
    success.style.display = "block";
  }
}

// -------------------------------------------------------------
// MODALS LOGIC
// -------------------------------------------------------------

function openLaureateModal(id) {
  const l = NOBEL_DATA.laureates.find(item => item.id === id);
  if (!l) return;

  const modal = document.getElementById("laureate-modal");
  const modalContent = document.getElementById("laureate-modal-content");

  if (modal && modalContent) {
    const imageSide = l.image 
      ? `<div class="modal-split-img-side"><img src="${l.image}" alt="${l.name}"></div>` 
      : `<div class="modal-split-img-side"><div class="modal-split-img-placeholder"><i class="fas ${getCategoryIcon(l.category)}"></i></div></div>`;

    modalContent.innerHTML = `
      <button class="modal-close" onclick="closeLaureateModal()"><i class="fas fa-times"></i></button>
      <div class="modal-split-container">
        <!-- Image Side Column -->
        ${imageSide}
        
        <!-- Text details side column -->
        <div style="display: flex; flex-direction: column; height: 100%; max-height: 90vh; overflow-y: auto;">
          <div class="modal-header-color">
            <div class="modal-category">
              <i class="fas ${getCategoryIcon(l.category)}"></i> Nobel Prize in ${getCategoryName(l.category)}
            </div>
            <h2 class="modal-title">${l.name}</h2>
            <div class="modal-meta-row">
              <span><strong>Year:</strong> ${l.year}</span>
              <span><strong>Country:</strong> ${l.country}</span>
            </div>
          </div>
          <div class="modal-body" style="flex-grow: 1;">
            <h4 class="modal-section-title">Award Motivation</h4>
            <p class="modal-motivation">"${l.motivation}"</p>
            
            <h4 class="modal-section-title">Career Brief & Bio</h4>
            <p class="modal-brief-text">${l.brief}</p>
            
            <h4 class="modal-section-title">Key Accomplishments</h4>
            <ul class="modal-list">
              ${l.accomplishments.map(acc => `<li>${acc}</li>`).join('')}
            </ul>
          </div>
        </div>
      </div>
    `;
    modal.style.display = "flex";
    document.body.style.overflow = "hidden"; // Disable scroll
  }
}

function closeLaureateModal() {
  const modal = document.getElementById("laureate-modal");
  if (modal) {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
  }
}

// Category Detail Overlay Modal
function openCategoryModal(catId) {
  const cat = NOBEL_DATA.categories.find(item => item.id === catId);
  if (!cat) return;

  const modal = document.getElementById("laureate-modal");
  const modalContent = document.getElementById("laureate-modal-content");

  if (modal && modalContent) {
    modalContent.innerHTML = `
      <button class="modal-close" onclick="closeLaureateModal()"><i class="fas fa-times"></i></button>
      <div class="modal-header-color" style="background: linear-gradient(135deg, #2a1f42 0%, #0f1524 100%);">
        <div class="modal-category" style="color: var(--accent-gold);">
          <i class="fas ${cat.icon}"></i> Academy Details
        </div>
        <h2 class="modal-title">Nobel Prize in ${cat.name}</h2>
        <div class="modal-meta-row">
          <span><strong>Established:</strong> ${cat.established}</span>
        </div>
      </div>
      <div class="modal-body">
        <h4 class="modal-section-title">Description</h4>
        <p class="modal-brief-text">${cat.description}</p>
        
        <h4 class="modal-section-title">Awarding Body</h4>
        <p class="modal-brief-text"><i class="fas fa-university" style="color: var(--accent-gold); margin-right: 0.5rem;"></i>${cat.awardedBy}</p>
        
        <h4 class="modal-section-title">Notable Historical Discoveries</h4>
        <p class="modal-brief-text">${cat.famousInvention}</p>
        
        <div style="text-align: right; margin-top: 2rem;">
          <a href="#/winners" onclick="closeLaureateModal(); setCategoryFilter('${cat.id}');" class="btn btn-primary" style="font-size: 0.8rem;">Explore Winners</a>
        </div>
      </div>
    `;
    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
  }
}

// Helper methods to resolve Category properties
function getCategoryName(id) {
  switch (id) {
    case "physics": return "Physics";
    case "chemistry": return "Chemistry";
    case "medicine": return "Physiology or Medicine";
    case "literature": return "Literature";
    case "peace": return "Peace";
    case "economics": return "Economic Sciences";
    default: return "";
  }
}

function getCategoryIcon(id) {
  switch (id) {
    case "physics": return "fa-atom";
    case "chemistry": return "fa-flask";
    case "medicine": return "fa-dna";
    case "literature": return "fa-book-open";
    case "peace": return "fa-dove";
    case "economics": return "fa-chart-line";
    default: return "fa-award";
  }
}

// Videos Section Logic
function renderVideos(container) {
  const activeVideo = NOBEL_DATA.videos.find(v => v.id === STATE.activeVideoId) || NOBEL_DATA.videos[0];
  
  let playlistHTML = "";
  NOBEL_DATA.videos.forEach(v => {
    playlistHTML += `
      <div class="playlist-item ${v.id === activeVideo.id ? 'active' : ''}" onclick="selectVideo('${v.id}')">
        <div class="playlist-thumb">
          <img src="${v.thumbnail}" alt="${v.title}">
          <i class="fas fa-play-circle"></i>
        </div>
        <div class="playlist-details">
          <h4 class="playlist-title">${v.title}</h4>
          <div class="playlist-meta">
            <span class="playlist-type">${v.type === 'invention' ? 'Invention' : 'History'}</span>
            <span><i class="far fa-clock"></i> ${v.duration}</span>
          </div>
        </div>
      </div>
    `;
  });

  container.innerHTML = `
    <section class="section-padding">
      <div class="container animate-fade-in-up">
        <h1 class="section-title">Informative <span>Videos</span></h1>
        <p class="section-subtitle">Watch details about groundbreaking scientific inventions and biographical documentaries.</p>
        
        <div class="videos-container">
          <!-- Active Video Screen Column -->
          <div>
            <div class="video-player-screen" id="active-video-player">
              <img src="${activeVideo.thumbnail}" class="video-screen-thumbnail" alt="${activeVideo.title}">
              <div class="video-screen-overlay" onclick="playActiveVideo('${activeVideo.youtubeId}')">
                <button class="btn-play-center"><i class="fas fa-play"></i></button>
                <h3 class="video-screen-title">${activeVideo.title}</h3>
              </div>
            </div>
            
            <div class="video-info-box glass-panel" style="margin-top: 1.5rem;">
              <h3 id="video-info-title">${activeVideo.title}</h3>
              <p class="video-info-description" id="video-info-desc">${activeVideo.description}</p>
              ${activeVideo.inventionDetail !== 'N/A' ? `
                <div class="video-tech-notes" id="video-info-tech">
                  <strong>Invention Mechanism:</strong> ${activeVideo.inventionDetail}
                </div>
              ` : '<div class="video-tech-notes" id="video-info-tech" style="display:none;"></div>'}
            </div>
          </div>

          <!-- Playlist Sidebar Column -->
          <div>
            <h3 style="font-family: var(--font-serif); font-size: 1.6rem; color: var(--accent-gold); margin-bottom: 1.5rem; display: flex; align-items: center; gap: 0.75rem;">
              <i class="fas fa-list"></i> Video Playlist
            </h3>
            <div class="videos-playlist">
              ${playlistHTML}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function selectVideo(id) {
  STATE.activeVideoId = id;
  const activeVideo = NOBEL_DATA.videos.find(v => v.id === id);
  if (!activeVideo) return;

  const appContent = document.getElementById("app-content");
  renderVideos(appContent);
}

function playActiveVideo(youtubeId) {
  const playerScreen = document.getElementById("active-video-player");
  if (playerScreen) {
    playerScreen.innerHTML = `
      <iframe class="video-iframe-container" src="https://www.youtube.com/embed/${youtubeId}?autoplay=1" allow="autoplay; encrypted-media" allowfullscreen></iframe>
    `;
  }
}

// About Us Page Controller
function renderAbout(container) {
  container.innerHTML = `
    <section class="section-padding">
      <div class="container animate-fade-in-up">
        <h1 class="section-title">About the <span>Nobel Foundation</span></h1>
        <p class="section-subtitle">Understanding the institution, selection committees, and Nobel Week procedures.</p>
        
        <div class="about-grid" style="margin-bottom: 5rem;">
          <div class="about-content">
            <h3>Our Mission</h3>
            <p>The Nobel Foundation is a private institution established in 1900 based on the will of Alfred Nobel. Its primary mission is to manage the assets made available through the will and protect the interests and autonomy of the award-giving bodies.</p>
            <p>Each year, these independent Swedish and Norwegian committees perform rigorous reviews of thousands of nominations submitted by qualified university professors, scientists, previous laureates, and parliamentarians worldwide, ensuring the final selections remain untainted by political or commercial bias.</p>
          </div>
          <div class="about-graphics" style="grid-template-columns: 1fr;">
            <div class="glass-panel" style="padding: 2rem;">
              <h4 style="font-family: var(--font-serif); font-size: 1.5rem; color: var(--accent-gold); margin-bottom: 1rem;"><i class="fas fa-university"></i> Awarding Authorities</h4>
              <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.8rem; font-size: 0.9rem; color: var(--text-secondary);">
                <li><strong>Royal Swedish Academy of Sciences:</strong> Physics, Chemistry, Economics</li>
                <li><strong>Nobel Assembly at Karolinska Institutet:</strong> Medicine</li>
                <li><strong>Swedish Academy:</strong> Literature</li>
                <li><strong>Norwegian Nobel Committee:</strong> Peace</li>
              </ul>
            </div>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem;">
          <div class="glass-panel" style="text-align: center; padding: 2.5rem 1.5rem;">
            <i class="fas fa-coins" style="font-size: 2.5rem; color: var(--accent-gold); margin-bottom: 1rem; display: block;"></i>
            <h4 style="font-family: var(--font-serif); font-size: 1.35rem; margin-bottom: 0.5rem;">The Prize Trust</h4>
            <p style="font-size: 0.9rem; color: var(--text-secondary);">Alfred Nobel's assets were invested in safe securities. The interest earned funds the prize amounts, currently worth 11.5 million SEK per category.</p>
          </div>
          <div class="glass-panel" style="text-align: center; padding: 2.5rem 1.5rem;">
            <i class="fas fa-passport" style="font-size: 2.5rem; color: var(--accent-gold); margin-bottom: 1rem; display: block;"></i>
            <h4 style="font-family: var(--font-serif); font-size: 1.35rem; margin-bottom: 0.5rem;">Independent Selection</h4>
            <p style="font-size: 0.9rem; color: var(--text-secondary);">Selection committees work strictly in secret. Their deliberations remain closed for 50 years to ensure complete academic freedom.</p>
          </div>
          <div class="glass-panel" style="text-align: center; padding: 2.5rem 1.5rem;">
            <i class="fas fa-glass-cheers" style="font-size: 2.5rem; color: var(--accent-gold); margin-bottom: 1rem; display: block;"></i>
            <h4 style="font-family: var(--font-serif); font-size: 1.35rem; margin-bottom: 0.5rem;">Nobel Week Lectures</h4>
            <p style="font-size: 0.9rem; color: var(--text-secondary);">Every December, laureates gather in Stockholm and Oslo to deliver their official lectures and receive their diplomas and medals from Royalty.</p>
          </div>
        </div>
      </div>
    </section>
  `;
}

// Interactive Map Page Controller
function renderMap(container) {
  container.innerHTML = `
    <section class="section-padding">
      <div class="container animate-fade-in-up">
        <h1 class="section-title">Laureate Distribution <span>Map</span></h1>
        <p class="section-subtitle">Click on any geographical region to explore the outstanding Nobel Laureates and achievements from that part of the world.</p>
        
        <div class="map-container">
          <div class="map-layout">
            <!-- Stylized SVG Map Wrap -->
            <div class="map-svg-wrap">
              <svg viewBox="0 0 1000 500" fill="none" xmlns="http://www.w3.org/2000/svg">
                <!-- North America -->
                <path id="region-na" class="map-region" d="M120 70 L280 70 L340 180 L220 280 L180 280 L80 180 Z" onclick="clickRegion('North America')" />
                <text x="200" y="170" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="13" font-weight="600" pointer-events="none" text-anchor="middle">NORTH AMERICA</text>
                
                <!-- Latin America / South America -->
                <path id="region-la" class="map-region" d="M220 290 L260 290 L320 400 L280 470 L230 470 L190 350 Z" onclick="clickRegion('Latin America')" />
                <text x="250" y="380" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="13" font-weight="600" pointer-events="none" text-anchor="middle">LATIN AMERICA</text>

                <!-- Europe -->
                <path id="region-eu" class="map-region" d="M420 80 L560 80 L580 170 L520 200 L440 200 L400 150 Z" onclick="clickRegion('Europe')" />
                <text x="490" y="140" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="13" font-weight="600" pointer-events="none" text-anchor="middle">EUROPE</text>

                <!-- Africa -->
                <path id="region-af" class="map-region" d="M430 220 L530 210 L590 320 L550 450 L480 450 L430 330 Z" onclick="clickRegion('Africa')" />
                <text x="500" y="320" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="13" font-weight="600" pointer-events="none" text-anchor="middle">AFRICA</text>

                <!-- Asia -->
                <path id="region-as" class="map-region" d="M590 80 L880 80 L920 250 L780 340 L640 340 L590 190 Z" onclick="clickRegion('Asia')" />
                <text x="750" y="200" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="13" font-weight="600" pointer-events="none" text-anchor="middle">ASIA</text>

                <!-- Oceania -->
                <path id="region-oc" class="map-region" d="M790 360 L920 360 L950 440 L880 470 L820 440 Z" onclick="clickRegion('Oceania')" />
                <text x="860" y="415" fill="var(--text-primary)" font-family="var(--font-sans)" font-size="13" font-weight="600" pointer-events="none" text-anchor="middle">OCEANIA</text>
              </svg>
            </div>

            <!-- Region Detail Side Column -->
            <div class="map-details-card" id="map-details-card">
              <div class="map-details-header">
                <h3 class="map-details-title" id="map-region-name">Select a Region</h3>
                <p class="map-details-count" id="map-region-count">Click on the map to see regional laureates</p>
              </div>
              <ul class="map-details-laureates" id="map-laureates-list">
                <li style="color: var(--text-muted); justify-content: center; border: none; padding: 4rem 0;">
                  No region selected
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
  // Set Europe as default active region initially
  clickRegion('Europe');
}

function clickRegion(regionName) {
  // Toggle Active Classes on Map Region Paths
  document.querySelectorAll(".map-region").forEach(path => {
    path.classList.remove("active");
  });

  let pathId = "";
  if (regionName === "North America") pathId = "region-na";
  else if (regionName === "Latin America") pathId = "region-la";
  else if (regionName === "Europe") pathId = "region-eu";
  else if (regionName === "Africa") pathId = "region-af";
  else if (regionName === "Asia") pathId = "region-as";
  else if (regionName === "Oceania") pathId = "region-oc";

  const activePath = document.getElementById(pathId);
  if (activePath) activePath.classList.add("active");

  const regionTitle = document.getElementById("map-region-name");
  const regionCount = document.getElementById("map-region-count");
  const listContainer = document.getElementById("map-laureates-list");

  if (!regionTitle || !regionCount || !listContainer) return;

  const list = getLaureatesByRegion(regionName);

  regionTitle.textContent = regionName;
  regionCount.textContent = `${list.length} Featured Laureates in Database`;

  if (list.length === 0) {
    listContainer.innerHTML = `<li style="color:var(--text-muted); justify-content:center; border:none; padding: 2rem 0;">No laureates in database for this region yet.</li>`;
    return;
  }

  let listHTML = "";
  list.forEach(l => {
    listHTML += `
      <li onclick="openLaureateModal('${l.id}')" style="cursor:pointer;">
        <span class="map-laureate-name">${l.name}</span>
        <span class="map-laureate-info">${l.year} | ${getCategoryName(l.category)}</span>
      </li>
    `;
  });
  listContainer.innerHTML = listHTML;
}

function getLaureatesByRegion(region) {
  return NOBEL_DATA.laureates.filter(l => {
    const country = l.country.toLowerCase();
    if (region === "Europe") {
      return country.includes("uk") || country.includes("france") || country.includes("poland") || country.includes("germany") || country.includes("united kingdom") || country.includes("switzerland");
    } else if (region === "North America") {
      return country.includes("united states") || country.includes("usa");
    } else if (region === "Asia") {
      return country.includes("pakistan") || country.includes("india") || country.includes("albania");
    } else if (region === "Latin America") {
      return country.includes("colombia");
    } else if (region === "Africa") {
      return country.includes("south africa") || country.includes("egypt") || country.includes("kenya");
    } else if (region === "Oceania") {
      return country.includes("australia") || country.includes("zealand");
    }
    return false;
  });
}

// Stats counter animation script
function animateCounters() {
  const counters = document.querySelectorAll(".stat-number");
  counters.forEach(counter => {
    const targetText = counter.getAttribute("data-target");
    if (!targetText) return;
    
    let target = parseFloat(targetText.replace(/[^\d\.]/g, ''));
    let suffix = targetText.replace(/[\d\.]/g, '');
    let isDecimal = targetText.includes('.');
    
    let duration = 1500; // 1.5 seconds
    let startTime = null;
    
    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      let progress = Math.min((timestamp - startTime) / duration, 1);
      let currentVal = progress * target;
      
      if (isDecimal) {
        counter.textContent = currentVal.toFixed(1) + suffix;
      } else {
        counter.textContent = Math.floor(currentVal) + suffix;
      }
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        counter.textContent = targetText; // Ensure exact final value
      }
    }
    
    window.requestAnimationFrame(step);
  });
}
