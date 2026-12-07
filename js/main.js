const heroSwiper = new Swiper('.hero-swiper', {
  loop: true,
  autoplay: {
    delay: 4000,
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
});

AOS.init({
  duration: 800,
  once: true,
});

const productCards = document.querySelectorAll('.product-card');
const quickview = document.querySelector('#quickview');
