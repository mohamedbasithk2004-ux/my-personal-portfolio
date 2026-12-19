/**
 * Mohamed Basith K - Portfolio Interactive Engine
 * Handles Canvas Particles, Theme Toggle, Smooth Navigation,
 * Project Modals, Skills Filtering, Contact Form & Resume Viewer.
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initCanvasParticles();
  initTypingEffect();
  initNavigation();
  initSkillFilters();
  initProjectFilters();
  initProjectModals();
  initResumeModal();
  initContactForm();
  initClipboardCopy();
  initBackToTop();
});

/* ===================================================================
   1. Theme Management (Dark / Light)
   =================================================================== */
function initTheme() {
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('mb_portfolio_theme') || 'dark';

  document.body.setAttribute('data-theme', savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.body.getAttribute('data-theme');
      const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.body.setAttribute('data-theme', nextTheme);
      localStorage.setItem('mb_portfolio_theme', nextTheme);
    });
  }
}

/* ===================================================================
   2. Interactive Background Canvas (Constellation Particles)
   =================================================================== */
function initCanvasParticles() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    initParticles();
  });

  const mouse = { x: null, y: null, radius: 120 };

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
  });

  let particles = [];
  const particleCount = Math.min(Math.floor((width * height) / 18000), 75);

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.7;
      this.vy = (Math.random() - 0.5) * 0.7;
      this.radius = Math.random() * 2 + 1;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;

      // Mouse interaction
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          this.x -= (dx / dist) * force * 2.5;
          this.y -= (dy / dist) * force * 2.5;
        }
      }
    }

    draw(theme) {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = theme === 'dark' ? 'rgba(6, 182, 212, 0.45)' : 'rgba(59, 130, 246, 0.35)';
      ctx.fill();
    }
  }

  function initParticles() {
    particles = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }
  }

  initParticles();

  function animate() {
    ctx.clearRect(0, 0, width, height);
    const theme = document.body.getAttribute('data-theme') || 'dark';

    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw(theme);

      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 110) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          const opacity = (1 - dist / 110) * (theme === 'dark' ? 0.18 : 0.12);
          ctx.strokeStyle = theme === 'dark'
            ? `rgba(99, 102, 241, ${opacity})`
            : `rgba(59, 130, 246, ${opacity})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animate);
  }

  animate();
}

/* ===================================================================
   3. Hero Animated Typing Effect
   =================================================================== */
function initTypingEffect() {
  const typedEl = document.getElementById('typedText');
  if (!typedEl) return;

  const roles = [
    'Frontend & Backend Developer',
    'Frontend Developer',
    'Backend Developer',
    'Python & C# Application Builder'
  ];

  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let delay = 100;

  function type() {
    const currentRole = roles[roleIdx];

    if (isDeleting) {
      typedEl.textContent = currentRole.substring(0, charIdx - 1);
      charIdx--;
      delay = 45;
    } else {
      typedEl.textContent = currentRole.substring(0, charIdx + 1);
      charIdx++;
      delay = 95;
    }

    if (!isDeleting && charIdx === currentRole.length) {
      delay = 2000; // Pause at full text
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      delay = 400; // Pause before new word
    }

    setTimeout(type, delay);
  }

  type();
}

/* ===================================================================
   4. Navigation & Active Scroll Spy
   =================================================================== */
function initNavigation() {
  const navbar = document.querySelector('.navbar-wrapper');
  const hamburger = document.getElementById('hamburgerBtn');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  // Scroll Navbar blur enhancement
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Scroll spy
    const scrollPos = window.scrollY + 180;
    const atPageBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 20;

    if (atPageBottom) {
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === '#contact');
      });
      return;
    }

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });

  // Mobile Hamburger Menu
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      hamburger.classList.toggle('active');
      hamburger.setAttribute('aria-expanded', isOpen);
    });

    // Close on link click
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });
  }
}

/* ===================================================================
   5. Technical Skills Filtering
   =================================================================== */
function initSkillFilters() {
  const tabs = document.querySelectorAll('.skill-tab');
  const cards = document.querySelectorAll('.skill-category-card');
  const skillsGrid = document.querySelector('.skills-grid');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-filter');
      if (skillsGrid) {
        skillsGrid.classList.toggle('is-filtered', filter !== 'all');
      }

      cards.forEach((card) => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || filter === cat) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.35s ease';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ===================================================================
   6. Projects Category Filtering
   =================================================================== */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const projectsGrid = document.querySelector('.projects-grid');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      if (projectsGrid) {
        projectsGrid.classList.toggle('is-filtered', filter !== 'all');
      }

      projectCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || filter === category) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.4s ease';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ===================================================================
   7. Project Detailed Modals
   =================================================================== */
const projectData = {
  'ev-charging': {
    badge: 'C# Console Application',
    title: 'EV Charging Slot Booking',
    tech: 'C# • Object-Oriented Programming • Arrays • Role-Based Workflows',
    summary:
      'A console-based electric vehicle charging slot reservation system built with Admin and Customer modules and role-based access, supporting viewing, booking, updating, and cancelling slots with real-time availability checks.',
    highlights: [
      'Engineered differentiated Admin and Customer modules with role-based access control.',
      'Implemented slot viewing, booking, updating, cancellation, and real-time availability checking.',
      'Used structured arrays for efficient in-memory data handling and fast slot lookup.',
      'Structured clean, maintainable C# code with defensive input validation.'
    ],
    codePreview: `// High-Level Slot Management Flow
public class SlotManager {
    private Slot[] chargingSlots;
    public bool BookSlot(int slotId, Customer customer) {
        if (chargingSlots[slotId].IsAvailable) {
            chargingSlots[slotId].Reserve(customer);
            return true;
        }
        return false;
    }
}`
  },
  'instagram-reach': {
    badge: 'Python & Data Visualization',
    title: 'Instagram Reach Analysis',
    tech: 'Python • Pandas • NumPy • Matplotlib • Seaborn',
    summary:
      'An exploratory data analysis project that cleans and prepares social media performance data to uncover engagement patterns and communicate reach trends through clear, informative visualizations.',
    highlights: [
      'Cleaned and prepared raw performance datasets using Pandas and NumPy.',
      'Explored audience engagement patterns across impressions, likes, shares, and saves.',
      'Created clear visualizations with Matplotlib and Seaborn to communicate reach trends.',
      'Turned raw metrics into actionable insights focused on clarity for end users.'
    ],
    codePreview: `# Data Cleaning & Visualization Pipeline
import pandas as pd
import seaborn as sns
import matplotlib.pyplot as plt

df = pd.read_csv('instagram_reach.csv')
plt.figure(figsize=(10, 6))
sns.scatterplot(data=df, x='Impressions', y='Likes', hue='Shares')
plt.title('Impression vs Engagement Distribution')
plt.show()`
  }
};

function initProjectModals() {
  const modal = document.getElementById('projectModal');
  const closeBtn = document.getElementById('modalCloseBtn');
  const dynamicContent = document.getElementById('modalDynamicContent');
  const openBtns = document.querySelectorAll('.open-modal-btn');

  if (!modal || !dynamicContent) return;

  openBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const projectId = btn.getAttribute('data-project');
      const data = projectData[projectId];

      if (data) {
        dynamicContent.innerHTML = `
          <span class="modal-project-badge">${data.badge}</span>
          <h2 class="modal-project-title">${data.title}</h2>
          <div class="modal-project-tech">${data.tech}</div>
          <p class="project-desc">${data.summary}</p>
          
          <h4 class="modal-section-title"><i class="fa-solid fa-list-check"></i> Key Engineering Highlights</h4>
          <ul class="modal-feature-list">
            ${data.highlights.map((h) => `<li><i class="fa-solid fa-check"></i> <span>${h}</span></li>`).join('')}
          </ul>

          <h4 class="modal-section-title"><i class="fa-solid fa-terminal"></i> Architecture / Code Snippet Preview</h4>
          <div class="modal-code-snippet">
            <pre><code>${escapeHtml(data.codePreview)}</code></pre>
          </div>
        `;

        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  function closeModal() {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modal.querySelector('.modal-backdrop').addEventListener('click', closeModal);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/* ===================================================================
   8. Resume Modal & Print Engine
   =================================================================== */
function initResumeModal() {
  const resumeModal = document.getElementById('resumeModal');
  const openResumeBtn = document.getElementById('openResumeBtn');
  const heroResumeBtn = document.getElementById('heroResumeBtn');
  const closeResumeBtn = document.getElementById('resumeModalCloseBtn');
  const printResumeBtn = document.getElementById('printResumeBtn');

  if (!resumeModal) return;

  function openResume() {
    resumeModal.classList.add('active');
    resumeModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeResume() {
    resumeModal.classList.remove('active');
    resumeModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (openResumeBtn) openResumeBtn.addEventListener('click', openResume);
  if (heroResumeBtn) heroResumeBtn.addEventListener('click', openResume);
  if (closeResumeBtn) closeResumeBtn.addEventListener('click', closeResume);
  resumeModal.querySelector('.modal-backdrop').addEventListener('click', closeResume);

  if (printResumeBtn) {
    printResumeBtn.addEventListener('click', () => {
      window.print();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && resumeModal.classList.contains('active')) {
      closeResume();
    }
  });
}

/* ===================================================================
   9. Contact Form Handling with Pre-filled Mailto Fallback
   =================================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');
  const subjectSelect = document.getElementById('messageSubject');
  const customSubjectGroup = document.getElementById('customSubjectGroup');
  const customSubjectInput = document.getElementById('customSubject');

  if (!form || !feedback) return;

  function toggleCustomSubject() {
    if (!subjectSelect || !customSubjectGroup || !customSubjectInput) return;
    const isOther = subjectSelect.value === 'Other';
    customSubjectGroup.hidden = !isOther;
    customSubjectInput.required = isOther;
    if (!isOther) {
      customSubjectInput.value = '';
    }
  }

  if (subjectSelect) {
    subjectSelect.addEventListener('change', toggleCustomSubject);
    toggleCustomSubject();
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('senderName').value.trim();
    const email = document.getElementById('senderEmail').value.trim();
    const selectedSubject = subjectSelect ? subjectSelect.value.trim() : '';
    const customSubject = customSubjectInput ? customSubjectInput.value.trim() : '';
    const subject = selectedSubject === 'Other' ? customSubject : selectedSubject;
    const message = document.getElementById('senderMessage').value.trim();

    if (!name || !email || !selectedSubject || (selectedSubject === 'Other' && !customSubject) || !message) {
      feedback.textContent =
        selectedSubject === 'Other' && !customSubject
          ? 'Please enter your custom subject.'
          : 'Please fill out all required fields.';
      feedback.className = 'form-feedback error';
      return;
    }

    feedback.textContent = 'Preparing email draft to Mohamed Basith...';
    feedback.className = 'form-feedback success';

    // Construct mailto link
    const mailtoLink = `mailto:mohamedbasithk2004@gmail.com?subject=${encodeURIComponent(
      `[Portfolio Inquiry] ${subject} - from ${name}`
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}\n\nSent via Mohamed Basith's Portfolio`
    )}`;

    setTimeout(() => {
      window.location.href = mailtoLink;
      feedback.textContent = 'Thank you! Your default email client has been opened to send this message.';
      form.reset();
      toggleCustomSubject();
    }, 600);
  });
}

/* ===================================================================
   10. Clipboard Copy Utility
   =================================================================== */
function initClipboardCopy() {
  const copyBtn = document.getElementById('copyEmailBtn');
  const emailVal = 'mohamedbasithk2004@gmail.com';

  if (!copyBtn) return;

  const tooltip = copyBtn.querySelector('.copy-tooltip');

  copyBtn.addEventListener('click', () => {
    navigator.clipboard
      .writeText(emailVal)
      .then(() => {
        if (tooltip) {
          tooltip.textContent = 'Copied!';
          tooltip.classList.add('show');
          setTimeout(() => {
            tooltip.textContent = 'Copy';
            tooltip.classList.remove('show');
          }, 2200);
        }
      })
      .catch(() => {
        // Fallback prompt
        prompt('Copy email:', emailVal);
      });
  });
}

/* ===================================================================
   11. Back to Top Button
   =================================================================== */
function initBackToTop() {
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* Keyframe helper for dynamic filter animations */
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(styleSheet);
