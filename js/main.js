/* ==========================================================================
   PORTFOLIO INTERACTIVITY & RENDERING ENGINE
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.PORTFOLIO_DATA;
  const defaultProfile = { ...DATA.profile };
  let profile = { ...defaultProfile };

  try {
    const saved = localStorage.getItem('zaid_portfolio_profile_v1');
    if (saved) profile = { ...defaultProfile, ...JSON.parse(saved) };
  } catch (err) {
    // Ignore storage errors in restricted contexts
  }

  /* --------------------------------------------------------
     1. BIND PROFILE DATA TO DOM
  -------------------------------------------------------- */
  function applyProfileToDOM() {
    const parts = (profile.fullName || 'Zaid Chikte').trim().split(/\s+/);
    const firstName = parts[0] || 'Zaid';
    const initials = parts.map((p) => p[0]).join('').slice(0, 2).toUpperCase() || 'ZC';

    document.title = `${profile.fullName} — ${profile.role}`;

    document.querySelectorAll('[data-bind="fullName"]').forEach((el) => (el.textContent = profile.fullName));
    document.querySelectorAll('[data-bind="firstName"]').forEach((el) => (el.textContent = firstName));
    document.querySelectorAll('[data-bind="initials"]').forEach((el) => (el.textContent = initials));
    document.querySelectorAll('[data-bind="role"]').forEach((el) => (el.textContent = profile.role));
    document.querySelectorAll('[data-bind="heroIntro"]').forEach((el) => (el.textContent = profile.heroIntro));
    document.querySelectorAll('[data-bind="bio"]').forEach((el) => (el.textContent = profile.bio));
    document.querySelectorAll('[data-bind="educationShort"]').forEach((el) => (el.textContent = profile.educationShort));
    document.querySelectorAll('[data-bind="email"]').forEach((el) => (el.textContent = profile.email));
    document.querySelectorAll('[data-bind="phone"]').forEach((el) => (el.textContent = profile.phone));
    document.querySelectorAll('[data-bind="location"]').forEach((el) => (el.textContent = profile.location));
    document.querySelectorAll('[data-bind="availability"]').forEach((el) => (el.textContent = profile.availability));

    document.querySelectorAll('[data-bind-href="github"]').forEach((el) => el.setAttribute('href', profile.github || '#'));
    document.querySelectorAll('[data-bind-href="linkedin"]').forEach((el) => el.setAttribute('href', profile.linkedin || '#'));
    document.querySelectorAll('[data-bind-href="cvAiMl"]').forEach((el) => el.setAttribute('href', profile.cvAiMlPath || '#'));
    document.querySelectorAll('[data-bind-href="cvSwe"]').forEach((el) => el.setAttribute('href', profile.cvSwePath || '#'));
  }

  /* --------------------------------------------------------
     2. TOAST HELPER
  -------------------------------------------------------- */
  let toastTimer;
  function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toastMessage');
    toastMsg.textContent = message;
    toast.classList.remove('translate-y-20', 'opacity-0', 'pointer-events-none');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.add('translate-y-20', 'opacity-0', 'pointer-events-none');
    }, 3200);
  }

  /* --------------------------------------------------------
     3. HERO TYPEWRITER EFFECT
  -------------------------------------------------------- */
  const roles = DATA.typewriterRoles;
  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  const typewriterEl = document.getElementById('typewriterText');

  function tickTypewriter() {
    const currentRole = roles[roleIdx];
    if (!isDeleting) {
      typewriterEl.textContent = currentRole.slice(0, charIdx + 1);
      charIdx++;
      if (charIdx === currentRole.length) {
        isDeleting = true;
        setTimeout(tickTypewriter, 1600);
        return;
      }
      setTimeout(tickTypewriter, 80);
    } else {
      typewriterEl.textContent = currentRole.slice(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(tickTypewriter, 350);
        return;
      }
      setTimeout(tickTypewriter, 45);
    }
  }

  /* --------------------------------------------------------
     4. RENDER RESUME CARDS
  -------------------------------------------------------- */
  function renderResume() {
    const grid = document.getElementById('resumeGrid');
    grid.innerHTML = DATA.resume
      .map(
        (item) => `
        <div class="rounded-2xl bg-surface border border-surface-border p-7 hover:border-gold/40 transition-all">
          <div class="flex items-center justify-between gap-3 flex-wrap">
            <span class="text-gold font-extrabold text-base sm:text-lg tracking-wide">${item.period}</span>
            <span class="px-3 py-1 rounded-full bg-black border border-white/10 text-[11px] font-semibold uppercase tracking-wider text-gray-300">${item.badge}</span>
          </div>
          <h3 class="text-xl font-bold text-white mt-3">${item.title}</h3>
          <p class="text-xs uppercase tracking-widest text-gray-400 font-semibold mt-1 mb-4">${item.organization}</p>
          <p class="text-gray-400 text-sm leading-relaxed">${item.description}</p>
        </div>
      `
      )
      .join('');
  }

  /* --------------------------------------------------------
     5. RENDER SKILLS & PROGRESS BARS
  -------------------------------------------------------- */
  function renderSkills(filter = 'all') {
    const stackGrid = document.getElementById('techStackGrid');
    const barsGrid = document.getElementById('skillBarsGrid');

    const filteredStack = filter === 'all' ? DATA.techStack : DATA.techStack.filter((s) => s.cat === filter);
    const filteredBars = filter === 'all' ? DATA.skillBars : DATA.skillBars.filter((b) => b.cat === filter);

    stackGrid.innerHTML = filteredStack
      .map(
        (item) => `
        <div class="rounded-2xl bg-surface border border-surface-border p-5 flex flex-col items-center justify-center text-center hover:border-gold/50 hover:-translate-y-1 transition-all">
          <div class="w-12 h-12 rounded-xl bg-black border border-white/10 flex items-center justify-center font-extrabold text-sm mb-3" style="color: ${item.color}">
            ${item.badge}
          </div>
          <span class="text-xs sm:text-sm font-semibold text-gray-200">${item.name}</span>
        </div>
      `
      )
      .join('');

    barsGrid.innerHTML = filteredBars
      .map(
        (bar) => `
        <div>
          <div class="flex items-center justify-between mb-2">
            <span class="text-sm font-semibold text-white">${bar.name}</span>
            <span class="text-sm font-bold text-gold">${bar.pct}%</span>
          </div>
          <div class="w-full h-2.5 rounded-full bg-surface border border-surface-border overflow-hidden">
            <div class="skill-bar-fill h-full rounded-full bg-gradient-to-r from-amber-500 to-gold" data-width="${bar.pct}%"></div>
          </div>
        </div>
      `
      )
      .join('');

    requestAnimationFrame(() => {
      barsGrid.querySelectorAll('.skill-bar-fill').forEach((el) => {
        el.style.width = el.getAttribute('data-width');
      });
    });
  }

  /* --------------------------------------------------------
     6. RENDER PROJECTS & MODAL
  -------------------------------------------------------- */
  const projectModal = document.getElementById('projectModal');

  function openProjectModal(proj) {
    document.getElementById('modalMockup').innerHTML = proj.mockup;
    document.getElementById('modalCategory').textContent = `${proj.categoryLabel} · ${proj.status}`;
    document.getElementById('modalTitle').textContent = proj.title;
    document.getElementById('modalDescription').textContent = proj.fullDesc;
    document.getElementById('modalFeatures').innerHTML = proj.features
      .map((f) => `<li class="flex items-start gap-2"><span class="text-gold mt-0.5">&#10003;</span><span>${f}</span></li>`)
      .join('');
    document.getElementById('modalTags').innerHTML = proj.tags
      .map((t) => `<span class="px-3 py-1 rounded-full bg-surface border border-surface-border text-xs text-gray-300">${t}</span>`)
      .join('');
    document.getElementById('modalDemoLink').setAttribute('href', proj.demoUrl);
    document.getElementById('modalGithubLink').setAttribute('href', proj.githubUrl);

    projectModal.classList.remove('hidden');
    projectModal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    projectModal.classList.add('hidden');
    projectModal.classList.remove('flex');
    document.body.style.overflow = '';
  }

  function renderProjects(filter = 'all') {
    const grid = document.getElementById('projectsGrid');
    const list = filter === 'all' ? DATA.projects : DATA.projects.filter((p) => p.category === filter);

    grid.innerHTML = list
      .map(
        (proj) => `
        <article
          data-project-id="${proj.id}"
          class="project-card group cursor-pointer rounded-2xl bg-surface border border-surface-border overflow-hidden hover:border-gold/50 transition-all flex flex-col"
        >
          <div class="relative h-48 w-full overflow-hidden border-b border-white/5">
            ${proj.mockup}
            <div class="project-overlay absolute inset-0 bg-gold/90 flex flex-col items-center justify-center p-5 text-center">
              <span class="text-xs font-bold uppercase tracking-widest text-black/80 mb-1">${proj.categoryLabel}</span>
              <h4 class="text-lg font-extrabold text-black mb-2">${proj.title}</h4>
              <span class="px-4 py-1.5 rounded-full bg-black text-gold text-xs font-bold uppercase tracking-wider">View Details</span>
            </div>
          </div>

          <div class="p-6 flex-1 flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between gap-2">
                <span class="text-[11px] font-bold uppercase tracking-widest text-gold">${proj.categoryLabel}</span>
                <span class="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-black border border-white/10 text-gray-400">${proj.status}</span>
              </div>
              <h3 class="text-lg font-bold text-white mt-1.5 mb-2 group-hover:text-gold transition-colors">${proj.title}</h3>
              <p class="text-gray-400 text-sm leading-relaxed mb-4">${proj.shortDesc}</p>
            </div>
            <div class="flex flex-wrap gap-2">
              ${proj.tags.map((t) => `<span class="px-2.5 py-1 rounded-md bg-black border border-white/10 text-[11px] font-medium text-gray-300">${t}</span>`).join('')}
            </div>
          </div>
        </article>
      `
      )
      .join('');

    grid.querySelectorAll('[data-project-id]').forEach((card) => {
      card.addEventListener('click', () => {
        const found = DATA.projects.find((p) => p.id === card.getAttribute('data-project-id'));
        if (found) openProjectModal(found);
      });
    });
  }

  document.getElementById('closeProjectModal').addEventListener('click', closeProjectModal);
  projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) closeProjectModal();
  });

  /* --------------------------------------------------------
     7. FILTER CONTROLS
  -------------------------------------------------------- */
  document.querySelectorAll('.skill-filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.skill-filter-btn').forEach((b) => {
        b.className = 'skill-filter-btn px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-surface text-gray-300 border border-surface-border hover:border-gold hover:text-gold transition-all';
      });
      btn.className = 'skill-filter-btn px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-gold text-black transition-all';
      renderSkills(btn.getAttribute('data-skill-filter'));
    });
  });

  document.querySelectorAll('.project-filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.project-filter-btn').forEach((b) => {
        b.className = 'project-filter-btn px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-surface text-gray-300 border border-surface-border hover:border-gold hover:text-gold transition-all';
      });
      btn.className = 'project-filter-btn px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-gold text-black transition-all';
      renderProjects(btn.getAttribute('data-project-filter'));
    });
  });

  /* --------------------------------------------------------
     8. LIVE CUSTOMIZE DRAWER
  -------------------------------------------------------- */
  const customizeBackdrop = document.getElementById('customizeBackdrop');
  const customizeDrawer = document.getElementById('customizeDrawer');

  function openCustomizeDrawer() {
    document.getElementById('editFullName').value = profile.fullName;
    document.getElementById('editRole').value = profile.role;
    document.getElementById('editBio').value = profile.bio;
    document.getElementById('editEmail').value = profile.email;
    document.getElementById('editPhone').value = profile.phone;
    document.getElementById('editLocation').value = profile.location;
    document.getElementById('editGithub').value = profile.github;
    document.getElementById('editLinkedin').value = profile.linkedin;

    customizeBackdrop.classList.remove('hidden');
    requestAnimationFrame(() => customizeDrawer.classList.remove('translate-x-full'));
    document.body.style.overflow = 'hidden';
  }

  function closeCustomizeDrawer() {
    customizeDrawer.classList.add('translate-x-full');
    setTimeout(() => {
      customizeBackdrop.classList.add('hidden');
      document.body.style.overflow = '';
    }, 300);
  }

  document.getElementById('openCustomizeBtn').addEventListener('click', openCustomizeDrawer);
  document.getElementById('closeCustomizeBtn').addEventListener('click', closeCustomizeDrawer);
  customizeBackdrop.addEventListener('click', (e) => {
    if (e.target === customizeBackdrop) closeCustomizeDrawer();
  });

  document.getElementById('saveProfileBtn').addEventListener('click', () => {
    profile = {
      ...profile,
      fullName: document.getElementById('editFullName').value.trim() || defaultProfile.fullName,
      role: document.getElementById('editRole').value.trim() || defaultProfile.role,
      bio: document.getElementById('editBio').value.trim() || defaultProfile.bio,
      email: document.getElementById('editEmail').value.trim() || defaultProfile.email,
      phone: document.getElementById('editPhone').value.trim() || defaultProfile.phone,
      location: document.getElementById('editLocation').value.trim() || defaultProfile.location,
      github: document.getElementById('editGithub').value.trim() || defaultProfile.github,
      linkedin: document.getElementById('editLinkedin').value.trim() || defaultProfile.linkedin,
    };
    try {
      localStorage.setItem('zaid_portfolio_profile_v1', JSON.stringify(profile));
    } catch (err) {}
    applyProfileToDOM();
    closeCustomizeDrawer();
    showToast('Portfolio details updated!');
  });

  document.getElementById('resetProfileBtn').addEventListener('click', () => {
    profile = { ...defaultProfile };
    try {
      localStorage.removeItem('zaid_portfolio_profile_v1');
    } catch (err) {}
    applyProfileToDOM();
    closeCustomizeDrawer();
    showToast('Reset to default resume details.');
  });

  /* --------------------------------------------------------
     9. MOBILE MENU, SCROLL-SPY, REVEALS & COUNTERS
  -------------------------------------------------------- */
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const menuIconOpen = document.getElementById('menuIconOpen');
  const menuIconClose = document.getElementById('menuIconClose');

  mobileMenuBtn.addEventListener('click', () => {
    const isHidden = mobileMenu.classList.toggle('hidden');
    menuIconOpen.classList.toggle('hidden', !isHidden);
    menuIconClose.classList.toggle('hidden', isHidden);
  });

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      menuIconOpen.classList.remove('hidden');
      menuIconClose.classList.add('hidden');
    });
  });

  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 140;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-target'), 10) || 0;
          let current = 0;
          const step = Math.max(1, Math.ceil(target / 40));
          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              el.textContent = target;
              clearInterval(timer);
            } else {
              el.textContent = current;
            }
          }, 28);
          counterObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.4 }
  );
  document.querySelectorAll('.counter').forEach((el) => counterObserver.observe(el));

  /* --------------------------------------------------------
     10. CONTACT FORM (WITH MAILTO FALLBACK) & SCROLL TOP
  -------------------------------------------------------- */
  document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const subject = document.getElementById('contactSubject').value.trim();
    const message = document.getElementById('contactMessage').value.trim();

    if (!name || !email || !subject || !message) {
      showToast('Please fill in all required fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast('Please enter a valid email address.');
      return;
    }

    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${body}`;
    e.target.reset();
    showToast('Opening your email client to send the message!');
  });

  document.getElementById('scrollTopBtn').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProjectModal();
      if (!customizeBackdrop.classList.contains('hidden')) closeCustomizeDrawer();
    }
  });

  /* --------------------------------------------------------
     11. INITIALIZE
  -------------------------------------------------------- */
  document.getElementById('currentYear').textContent = new Date().getFullYear();
  applyProfileToDOM();
  renderResume();
  renderSkills('all');
  renderProjects('all');
  tickTypewriter();
})();
