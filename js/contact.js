const datePicker = flatpickr('#date', {
  locale: 'ko',
  dateFormat: 'Y-m-d',
  minDate: 'today',
});

const contactForm = document.querySelector('#contact-form');

const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const messageInput = document.querySelector('#message');
const agreeInput = document.querySelector('#agree');

const nameError = document.querySelector('#name-error');
const emailError = document.querySelector('#email-error');
const messageError = document.querySelector('#message-error');
const agreeError = document.querySelector('#agree-error');

const successModal = document.querySelector('#success-modal');
const successOk = successModal.querySelector('.modal-ok');

contactForm.addEventListener('submit', function (event) {
  event.preventDefault();

  let isValid = true;

  nameError.textContent = '';
  emailError.textContent = '';
  messageError.textContent = '';
  agreeError.textContent = '';

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();

  if (name === '') {
    nameError.textContent = '이름을 입력해주세요.';
    isValid = false;
  }

  if (email === '') {
    emailError.textContent = '이메일을 입력해주세요.';
    isValid = false;
  } else if (!email.includes('@') || !email.includes('.')) {
    emailError.textContent = '올바른 이메일 형식이 아니에요. (예: name@example.com)';
    isValid = false;
  }

  if (message.length < 10) {
    messageError.textContent = '문의 내용을 10자 이상 입력해주세요.';
    isValid = false;
  }

  if (!agreeInput.checked) {
    agreeError.textContent = '동의가 필요해요.';
    isValid = false;
  }

  if (isValid) {
    successModal.classList.add('active');
  }
});

successOk.addEventListener('click', function () {
  successModal.classList.remove('active');
  contactForm.reset();
  datePicker.clear();
});
