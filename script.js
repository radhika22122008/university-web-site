const pageLoader = document.getElementById('pageLoader');
const navMenu = document.getElementById('navMenu');
const menuToggle = document.getElementById('menuToggle');
const themeToggle = document.getElementById('themeToggle');
const backToTop = document.getElementById('backToTop');
const testimonialTrack = document.getElementById('testimonialTrack');
const prevTestimonial = document.getElementById('prevTestimonial');
const nextTestimonial = document.getElementById('nextTestimonial');
const revealElements = document.querySelectorAll('[data-reveal]');

const state = {
  testimonialIndex: 0,
  testimonials: testimonialTrack ? testimonialTrack.children.length : 0,
};

function hideLoader() {
  if (!pageLoader) return;
  pageLoader.style.opacity = '0';
  setTimeout(() => pageLoader.remove(), 500);
}

function toggleMenu() {
  navMenu.classList.toggle('active');
}

function updateTheme() {
  const isDark = document.documentElement.classList.toggle('dark');
  themeToggle.querySelector('.theme-icon').textContent = isDark ? '☀️' : '🌙';
}

function handleScroll() {
  const scrollY = window.scrollY;
  if (scrollY > 420) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
  revealOnScroll();
}

function revealOnScroll() {
  const windowHeight = window.innerHeight;
  revealElements.forEach((element) => {
    const rect = element.getBoundingClientRect();
    if (rect.top < windowHeight - 80) {
      element.classList.add('visible');
    }
  });
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function formatCounterValue(value, target) {
  return target === 95 ? `${value}%` : target >= 1000 ? `${value}+` : value;
}

function animateCounters() {
  const counters = document.querySelectorAll('.stat-value');
  counters.forEach((counter) => {
    const target = +counter.dataset.target;
    let current = 0;
    const step = Math.ceil(target / 120);
    const interval = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(interval);
      }
      counter.textContent = formatCounterValue(current, target);
    }, 12);
  });
}

function updateTestimonials() {
  const width = testimonialTrack.children[0].clientWidth + 24;
  const offset = Math.min(state.testimonialIndex, state.testimonials - 1) * width;
  testimonialTrack.style.transform = `translateX(-${offset}px)`;
}

function showNextTestimonial() {
  state.testimonialIndex = (state.testimonialIndex + 1) % state.testimonials;
  updateTestimonials();
}

function showPrevTestimonial() {
  state.testimonialIndex = (state.testimonialIndex - 1 + state.testimonials) % state.testimonials;
  updateTestimonials();
}

menuToggle.addEventListener('click', toggleMenu);
themeToggle.addEventListener('click', updateTheme);
backToTop.addEventListener('click', scrollToTop);
window.addEventListener('scroll', handleScroll);
window.addEventListener('load', () => {
  hideLoader();
  revealOnScroll();
  animateCounters();
  updateTestimonials();
});

if (nextTestimonial && prevTestimonial) {
  nextTestimonial.addEventListener('click', showNextTestimonial);
  prevTestimonial.addEventListener('click', showPrevTestimonial);
}

window.addEventListener('resize', updateTestimonials);
