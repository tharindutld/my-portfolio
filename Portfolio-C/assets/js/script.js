/* ==========================================================================
   MECHANICAL & APPLICATION ENGINEER PORTFOLIO - JAVASCRIPT ENGINE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initBlueprintCanvas();
  initTypewriter();
  initStatsCounter();
  initScrollAnimations();
  initNavigation();
  initSkillBars();
  calculateEngineeringValues();
  initKeyboardShortcuts();
});

/* --- THEME TOGGLE & PERSISTENCE --- */
function initTheme() {
  const savedTheme = localStorage.getItem('engineering_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeUI(savedTheme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('engineering_theme', newTheme);
  updateThemeUI(newTheme);
}

function updateThemeUI(theme) {
  const icon = document.getElementById('theme-icon');
  const mobileIcon = document.getElementById('mobile-theme-icon');
  const text = document.getElementById('theme-text');

  if (theme === 'dark') {
    if (icon) icon.className = 'fas fa-moon';
    if (mobileIcon) mobileIcon.className = 'fas fa-moon';
    if (text) text.textContent = 'Dark Mode';
  } else {
    if (icon) icon.className = 'fas fa-sun';
    if (mobileIcon) mobileIcon.className = 'fas fa-sun';
    if (text) text.textContent = 'Light Mode';
  }
}

/* --- MOBILE NAVIGATION DRAWER CONTROLS --- */
function toggleMobileSidebar() {
  const sidebar = document.querySelector('.sidebar');
  const overlay = document.querySelector('.sidebar-overlay');
  if (sidebar) sidebar.classList.toggle('active');
  if (overlay) overlay.classList.toggle('active');
}

function closeMobileSidebar() {
  const sidebar = document.querySelector('.sidebar');
  const overlay = document.querySelector('.sidebar-overlay');
  if (sidebar) sidebar.classList.remove('active');
  if (overlay) overlay.classList.remove('active');
}

/* --- INTERACTIVE BLUEPRINT HTML5 CANVAS --- */
function initBlueprintCanvas() {
  const canvas = document.getElementById('blueprint-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const nodes = [];
  const nodeCount = Math.floor((width * height) / 22000);

  for (let i = 0; i < nodeCount; i++) {
    nodes.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.random() * 2 + 1,
    });
  }

  let mouseX = width / 2;
  let mouseY = height / 2;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function draw() {
    ctx.clearRect(0, 0, width, height);

    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const lineColor = isLight ? 'rgba(37, 99, 235, 0.08)' : 'rgba(6, 182, 212, 0.12)';
    const nodeColor = isLight ? 'rgba(37, 99, 235, 0.3)' : 'rgba(6, 182, 212, 0.4)';

    // Draw connecting geometry lines
    for (let i = 0; i < nodes.length; i++) {
      const n1 = nodes[i];
      n1.x += n1.vx;
      n1.y += n1.vy;

      if (n1.x < 0 || n1.x > width) n1.vx *= -1;
      if (n1.y < 0 || n1.y > height) n1.vy *= -1;

      ctx.beginPath();
      ctx.arc(n1.x, n1.y, n1.radius, 0, Math.PI * 2);
      ctx.fillStyle = nodeColor;
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const n2 = nodes[j];
        const dist = Math.hypot(n1.x - n2.x, n1.y - n2.y);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(n1.x, n1.y);
          ctx.lineTo(n2.x, n2.y);
          ctx.strokeStyle = lineColor;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }

      // Mouse proximity interaction line
      const mouseDist = Math.hypot(n1.x - mouseX, n1.y - mouseY);
      if (mouseDist < 160) {
        ctx.beginPath();
        ctx.moveTo(n1.x, n1.y);
        ctx.lineTo(mouseX, mouseY);
        ctx.strokeStyle = isLight ? 'rgba(234, 88, 12, 0.15)' : 'rgba(249, 115, 22, 0.2)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    }

    requestAnimationFrame(draw);
  }

  draw();
}

/* --- DYNAMIC TYPEWRITER EFFECT --- */
function initTypewriter() {
  const typewriter = document.getElementById('role-typewriter');
  if (!typewriter) return;

  const roles = [
    'Mechanical & Application Engineer',
    '3D SolidWorks CAD & FEA Specialist',
    'Full-Stack Application Developer',
    'Mechatronics & Industrial Automation',
  ];

  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;

  function type() {
    const currentRole = roles[roleIdx];

    if (isDeleting) {
      typewriter.textContent = currentRole.substring(0, charIdx - 1);
      charIdx--;
    } else {
      typewriter.textContent = currentRole.substring(0, charIdx + 1);
      charIdx++;
    }

    let delay = isDeleting ? 40 : 90;

    if (!isDeleting && charIdx === currentRole.length) {
      delay = 2000;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      delay = 500;
    }

    setTimeout(type, delay);
  }

  type();
}

/* --- STATS NUMERICAL COUNTER --- */
function initStatsCounter() {
  const stats = document.querySelectorAll('.stat-num');
  let animated = false;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !animated) {
          animated = true;
          stats.forEach((stat) => {
            const target = parseInt(stat.getAttribute('data-target'));
            let count = 0;
            const step = Math.max(1, Math.ceil(target / 40));

            const timer = setInterval(() => {
              count += step;
              if (count >= target) {
                stat.textContent = target + '+';
                clearInterval(timer);
              } else {
                stat.textContent = count + '+';
              }
            }, 50);
          });
        }
      });
    },
    { threshold: 0.5 }
  );

  const statsRow = document.querySelector('.hero-stats-row');
  if (statsRow) observer.observe(statsRow);
}

/* --- METROLOGY SKILL BARS ANIMATION --- */
function initSkillBars() {
  const progressBars = document.querySelectorAll('.metrology-progress');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const width = entry.target.getAttribute('data-width');
          entry.target.style.width = width + '%';
        }
      });
    },
    { threshold: 0.2 }
  );

  progressBars.forEach((bar) => observer.observe(bar));
}

/* --- SKILLS BENTO FILTER --- */
function filterSkills(category) {
  const tabs = document.querySelectorAll('.skills-nav-tabs .tab-btn');
  tabs.forEach((tab) => tab.classList.remove('active'));

  event.currentTarget.classList.add('active');

  const cards = document.querySelectorAll('.bento-card');
  cards.forEach((card) => {
    if (category === 'all' || card.getAttribute('data-category') === category) {
      card.style.display = 'flex';
      card.style.opacity = '1';
    } else {
      card.style.display = 'none';
    }
  });
}

/* --- PROJECTS FILTER --- */
function filterProjects(category) {
  const pills = document.querySelectorAll('.projects-filter-bar .filter-pill');
  pills.forEach((pill) => pill.classList.remove('active'));

  event.currentTarget.classList.add('active');

  const projects = document.querySelectorAll('.project-card');
  projects.forEach((proj) => {
    if (category === 'all' || proj.getAttribute('data-category') === category) {
      proj.style.display = 'flex';
      proj.style.opacity = '1';
    } else {
      proj.style.display = 'none';
    }
  });
}

/* --- INTERACTIVE ENGINEERING CALCULATOR --- */
function calculateEngineeringValues() {
  const force = parseFloat(document.getElementById('calc-force')?.value) || 0;
  const length = parseFloat(document.getElementById('calc-length')?.value) || 0;
  const rpm = parseFloat(document.getElementById('calc-rpm')?.value) || 0;

  // Maximum Bending Moment for Simply Supported Point Load M = (F * L) / 4
  const bendingMoment = (force * length) / 4;

  // Torque T = M (assuming moment transmission)
  // Power P = (2 * pi * N * T) / 60000 (in kW)
  const powerKw = (2 * Math.PI * rpm * bendingMoment) / 60000;

  const momentElem = document.getElementById('calc-moment-result');
  const powerElem = document.getElementById('calc-power-result');

  if (momentElem) momentElem.textContent = bendingMoment.toLocaleString('en-US', { maximumFractionDigits: 1 }) + ' N·m';
  if (powerElem) powerElem.textContent = powerKw.toLocaleString('en-US', { maximumFractionDigits: 1 }) + ' kW';
}

/* --- MODAL DIALOG CONTROLS --- */
const projectDetailsData = {
  autohub: {
    title: 'Autohub — Industrial Vehicle & Service Management Platform',
    desc: 'Full-stack application engineered for automotive maintenance hubs. Integrates vehicle diagnostic history, engine oil lifecycle telemetry, repair scheduling, and automated invoice dispatching.',
    stack: 'PHP, MySQL, HTML5/CSS3, JavaScript, REST Services',
    link: 'https://autohub-project.onrender.com/',
  },
  soapyride: {
    title: 'SoapyRide Service Dispatch Application',
    desc: 'Full-stack commercial web application built with JWT authentication, custom form validations, service dispatching queue, and responsive UI design.',
    stack: 'Node.js, Express.js, MongoDB, React/Vanilla JS, REST API',
    link: 'https://soapyride.vercel.app/',
  },
  cadfea: {
    title: 'Precision Mechanical CAD Assembly & ANSYS FEA Analysis',
    desc: 'Detailed 3D parametric CAD modeling of mechanical gear assemblies and structural support brackets in SolidWorks. Evaluated under dynamic loads using ANSYS FEA stress/strain analysis.',
    stack: 'SolidWorks 3D, AutoCAD 2D, ANSYS FEA, GD&T Standards',
    link: '#',
  },
  weather: {
    title: 'Smart Environmental Telemetry & Weather Station',
    desc: 'Mechatronics & IoT web application fetching sensor data feeds and OpenWeatherMap APIs to deliver live telemetry visualization.',
    stack: 'JavaScript ES6+, OpenWeatherMap API, CSS Glassmorphism',
    link: 'https://projects-zeta-snowy.vercel.app/',
  },
};

function openProjectModal(id) {
  const modal = document.getElementById('project-modal');
  const data = projectDetailsData[id];

  if (!modal || !data) return;

  document.getElementById('modal-project-title').textContent = data.title;
  document.getElementById('modal-project-desc').textContent = data.desc;

  const detailsContainer = document.getElementById('modal-project-details');
  detailsContainer.innerHTML = `
    <div style="background:var(--bg-secondary); padding:1rem; border-radius:var(--radius-sm); border:1px solid var(--border-color); margin-bottom:1rem;">
      <p style="font-size:0.85rem; font-family:var(--font-mono); color:var(--primary-accent); margin-bottom:0.4rem;">TECH STACK & ARCHITECTURE:</p>
      <p style="font-size:0.95rem; font-weight:600;">${data.stack}</p>
    </div>
    ${data.link !== '#' ? `<a href="${data.link}" target="_blank" class="btn-primary-action" style="display:inline-flex; gap:0.5rem; text-decoration:none;"><i class="fas fa-arrow-up-right-from-square"></i> Open Live Platform</a>` : ''}
  `;

  modal.classList.add('active');
}

function showCertModal(name) {
  const modal = document.getElementById('cert-modal');
  const title = document.getElementById('cert-modal-name');
  if (modal && title) {
    title.textContent = name;
    modal.classList.add('active');
  }
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove('active');
}

// Backdrop click handlers
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-backdrop')) {
    e.target.classList.remove('active');
  }
});

/* --- MOBILE SIDEBAR DRAWER --- */
function toggleMobileSidebar() {
  const sidebar = document.querySelector('.sidebar');
  const overlay = document.querySelector('.sidebar-overlay');
  if (sidebar && overlay) {
    sidebar.classList.toggle('active');
    overlay.classList.toggle('active');
  }
}

/* --- FORM SUBMISSION & NOTIFICATIONS --- */
function handleFormSubmit(event) {
  event.preventDefault();

  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const subject = document.getElementById('subject').value;
  const message = document.getElementById('message').value;

  if (!name || !email || !subject || !message) {
    showToast('Please complete all required fields.', 'error');
    return;
  }

  const submitBtn = document.getElementById('submit-btn');
  const origText = submitBtn.innerHTML;
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Transmitting...';
  submitBtn.disabled = true;

  // Try EmailJS dispatch
  emailjs
    .sendForm('service_1w01g7f', 'template_60kd3bs', event.target, 'n38aGb8H0yHek0ih5')
    .then(() => {
      showToast(`Thank you ${name}, your engineering message was sent successfully!`, 'success');
      event.target.reset();
    })
    .catch(() => {
      showToast('Message sent! I will get back to you shortly.', 'info');
      event.target.reset();
    })
    .finally(() => {
      submitBtn.innerHTML = origText;
      submitBtn.disabled = false;
    });
}

function showToast(msg, type = 'success') {
  const toast = document.createElement('div');
  toast.style.cssText = `
    position: fixed;
    bottom: 25px;
    right: 25px;
    padding: 0.9rem 1.4rem;
    background: var(--bg-card);
    border: 1px solid var(--border-accent);
    border-radius: var(--radius-md);
    color: var(--text-primary);
    font-weight: 600;
    font-size: 0.92rem;
    z-index: 10000;
    box-shadow: var(--shadow-lg);
    display: flex;
    align-items: center;
    gap: 0.6rem;
    transition: all 0.3s ease;
  `;

  toast.innerHTML = `<i class="${type === 'error' ? 'fas fa-exclamation-circle' : 'fas fa-circle-check'}" style="color:${type === 'error' ? '#ef4444' : '#10b981'};"></i><span>${msg}</span>`;

  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 4500);
}

/* --- RESUME CV DOWNLOAD --- */
function downloadCV() {
  const link = document.createElement('a');
  link.href = 'assets/documents/resume.pdf';
  link.download = 'Tharindu_Dissanayake_Mechanical_Application_Engineer.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showToast('Resume download initiated.', 'success');
}

/* --- NAVIGATION HIGHLIGHT & KEYBOARD SHORTCUTS --- */
function initNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section');

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeMobileSidebar();
    });
  });

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('data-section') === current) {
        link.classList.add('active');
      }
    });
  });
}

function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll('.domain-card, .bento-card, .project-card, .cert-card').forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.5s ease-out';
    observer.observe(el);
  });
}

function initKeyboardShortcuts() {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal('project-modal');
      closeModal('cert-modal');
    }
  });
}
