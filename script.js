// Scroll Reveal Animation
const reveals = document.querySelectorAll('.reveal, .hero, .cards, .section, .achievements-box, .project-card, #footer');

function scrollReveal() {
  const triggerBottom = window.innerHeight * 0.85;

  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;

    if(top < triggerBottom) {
      el.classList.add('active');
    } else {
      el.classList.remove('active');
    }
  });
}

// Run on scroll
window.addEventListener('scroll', scrollReveal);

// Trigger on initial load
scrollReveal();
