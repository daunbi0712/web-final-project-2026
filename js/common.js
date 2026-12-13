const themeToggle = document.querySelector('.theme-toggle');
const themeIcon = themeToggle.querySelector('i');

themeToggle.addEventListener('click', function () {
  document.body.classList.toggle('dark');

  if (document.body.classList.contains('dark')) {
    themeIcon.classList.remove('fa-moon');
    themeIcon.classList.add('fa-sun');
  } else {
    themeIcon.classList.remove('fa-sun');
    themeIcon.classList.add('fa-moon');
  }
});

const menuToggle = document.querySelector('.menu-toggle');
const gnb = document.querySelector('.gnb');
const gnbClose = document.querySelector('.gnb-close');
const dim = document.querySelector('.dim');
const gnbLinks = document.querySelectorAll('.gnb-list a');

function openMenu() {
  gnb.classList.add('active');
  dim.classList.add('active');
}

function closeMenu() {
  gnb.classList.remove('active');
  dim.classList.remove('active');
}

menuToggle.addEventListener('click', openMenu);
gnbClose.addEventListener('click', closeMenu);
dim.addEventListener('click', closeMenu);

gnbLinks.forEach(function (link) {
  link.addEventListener('click', closeMenu);
});
