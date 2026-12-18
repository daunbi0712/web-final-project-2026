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
const quickviewImg = quickview.querySelector('.quickview-img');
const quickviewCat = quickview.querySelector('.quickview-cat');
const quickviewName = quickview.querySelector('.quickview-name');
const quickviewPrice = quickview.querySelector('.quickview-price');
const modalClose = quickview.querySelector('.modal-close');
const modalOk = quickview.querySelector('.modal-ok');

productCards.forEach(function (card) {
  card.addEventListener('click', function () {
    const img = card.querySelector('img');

    quickviewImg.src = img.src;
    quickviewImg.alt = img.alt;
    quickviewCat.textContent = card.querySelector('.product-cat').textContent;
    quickviewName.textContent = card.querySelector('.product-name').textContent;
    quickviewPrice.textContent = card.querySelector('.product-price').textContent;

    quickview.classList.add('active');
  });
});

function closeQuickview() {
  quickview.classList.remove('active');
}

modalClose.addEventListener('click', closeQuickview);
modalOk.addEventListener('click', closeQuickview);

quickview.addEventListener('click', function (event) {
  if (event.target === quickview) {
    closeQuickview();
  }
});
