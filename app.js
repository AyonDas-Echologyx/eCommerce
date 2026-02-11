// Header scroll effect
window.addEventListener('scroll', () => {
  const header = document.getElementById('header');
  header.classList.toggle('scrolled', window.scrollY > 50);
});

// Hero manual slider
const slider = document.getElementById('heroSlider');
const heroLeft = document.getElementById('heroLeft');
const heroRight = document.getElementById('heroRight');

let currentSlide = 0;
const totalSlides = slider ? slider.children.length : 0;

function goToSlide(index) {
  if (!slider) return;
  currentSlide = (index + totalSlides) % totalSlides; // handle negative
  slider.style.transform = `translateX(-${currentSlide * 100}%)`;
}

heroLeft?.addEventListener('click', () => {
  goToSlide(currentSlide - 1);
});

heroRight?.addEventListener('click', () => {
  goToSlide(currentSlide + 1);
});

// Summer carousel scroll (unchanged)
const summerCarousel = document.getElementById('summerCarousel');
if (summerCarousel) {
  const left = summerCarousel.parentElement.querySelector('.left');
  const right = summerCarousel.parentElement.querySelector('.right');

  left?.addEventListener('click', () => {
    summerCarousel.scrollBy({ left: -340, behavior: 'smooth' });
  });

  right?.addEventListener('click', () => {
    summerCarousel.scrollBy({ left: 340, behavior: 'smooth' });
  });
}