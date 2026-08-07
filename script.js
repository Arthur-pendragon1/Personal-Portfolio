const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

menuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

document.querySelectorAll('#mobile-menu a').forEach((link) => {
  link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
});

const phrases = [
  'Designing autonomous local AI workflows with resilient architecture.',
  'Securing digital ecosystems through thoughtful threat-aware systems.',
  'Building human-centered intelligence with Python and open-source tools.',
];

const output = document.getElementById('typing-output');
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeLoop() {
  const current = phrases[phraseIndex];
  output.textContent = current.slice(0, charIndex);

  if (!isDeleting && charIndex < current.length) {
    charIndex += 1;
    setTimeout(typeLoop, 55);
  } else if (!isDeleting && charIndex === current.length) {
    isDeleting = true;
    setTimeout(typeLoop, 1100);
  } else if (isDeleting && charIndex > 0) {
    charIndex -= 1;
    setTimeout(typeLoop, 35);
  } else {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    setTimeout(typeLoop, 400);
  }
}

typeLoop();

const modal = document.getElementById('modal');
const modalImage = document.getElementById('modal-image');
const modalClose = document.getElementById('modal-close');

document.querySelectorAll('[data-modal-image]').forEach((button) => {
  button.addEventListener('click', () => {
    modalImage.src = button.getAttribute('data-modal-image');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  });
});

function closeModal() {
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (event) => {
  if (event.target === modal) closeModal();
});

document.querySelectorAll('.cta-btn').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.cta-btn').forEach((item) => item.classList.remove('is-active'));
    button.classList.add('is-active');
  });
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (event) => {
    const targetId = anchor.getAttribute('href');
    const target = document.querySelector(targetId);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
