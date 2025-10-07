const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
const savedTheme = localStorage.getItem('portfolio-theme');

if (savedTheme) {
  body.classList.toggle('dark', savedTheme === 'dark');
} else if (prefersDark.matches) {
  body.classList.add('dark');
}

const updateThemePreference = () => {
  const isDark = body.classList.toggle('dark');
  localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
};

themeToggle?.addEventListener('click', updateThemePreference);

prefersDark.addEventListener('change', (event) => {
  if (!localStorage.getItem('portfolio-theme')) {
    body.classList.toggle('dark', event.matches);
  }
});

const filters = document.querySelectorAll('.filter-btn');
const projects = document.querySelectorAll('.project-card');

filters.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filters.forEach((btn) => btn.classList.toggle('active', btn === button));

    projects.forEach((card) => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.style.display = match ? 'block' : 'none';
      card.classList.toggle('is-hidden', !match);
    });
  });
});

const skillCaption = document.getElementById('skillCaption');
const skillDescriptions = {
  'Product Strategy':
    'Orchestrate roadmaps, KPI alignment, and experiments that focus on measurable value.',
  'UX Architecture':
    'Design multi-layered journeys, information flows, and interaction models for complex systems.',
  'Design Systems':
    'Build scalable foundations including tokens, components, and governance rituals.',
  'Frontend Engineering':
    'Ship performant interfaces with modern tooling, accessibility, and delightful micro-interactions.',
  Facilitation:
    'Lead workshops that unblock teams, align stakeholders, and spark creative collaboration.',
};

const skillButtons = document.querySelectorAll('.skill');

skillButtons.forEach((button) => {
  button.addEventListener('mouseenter', () => {
    const skill = button.dataset.skill;
    skillCaption.textContent = skillDescriptions[skill];
    skillButtons.forEach((btn) => btn.setAttribute('aria-pressed', btn === button));
  });

  button.addEventListener('focus', () => {
    const skill = button.dataset.skill;
    skillCaption.textContent = skillDescriptions[skill];
    skillButtons.forEach((btn) => btn.setAttribute('aria-pressed', btn === button));
  });

  button.addEventListener('mouseleave', () => {
    button.setAttribute('aria-pressed', 'false');
    skillCaption.textContent = 'Hover to explore the depth of each capability.';
  });

  button.addEventListener('blur', () => {
    button.setAttribute('aria-pressed', 'false');
    skillCaption.textContent = 'Hover to explore the depth of each capability.';
  });
});

const yearElement = document.getElementById('year');
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

[...document.querySelectorAll('.project-card'), ...document.querySelectorAll('.timeline__item')].forEach(
  (element, index) => {
    element.style.setProperty('--stagger', index);
    observer.observe(element);
  }
);
