const form = document.getElementById('contactForm');
const nameInput = document.getElementById('fullName');
const emailInput = document.getElementById('emailAddress');
const messageInput = document.getElementById('messageText');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const messageError = document.getElementById('messageError');
const successBanner = document.getElementById('successBanner');
const resetBtn = document.getElementById('resetBtn');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function setFieldError(inputEl, errorEl, message) {
  if (message) {
    inputEl.classList.add('input-error');
    errorEl.textContent = message;
    return false;
  }
  inputEl.classList.remove('input-error');
  errorEl.textContent = '';
  return true;
}

function validateName() {
  const val = nameInput.value.trim();
  if (!val) {
    return setFieldError(nameInput, nameError, 'Full name is required.');
  }
  if (val.length < 2) {
    return setFieldError(nameInput, nameError, 'Name must be at least 2 characters.');
  }
  return setFieldError(nameInput, nameError, '');
}

function validateEmail() {
  const val = emailInput.value.trim();
  if (!val) {
    return setFieldError(emailInput, emailError, 'Email address is required.');
  }
  if (!EMAIL_REGEX.test(val)) {
    return setFieldError(emailInput, emailError, 'Please enter a valid email address.');
  }
  return setFieldError(emailInput, emailError, '');
}

function validateMessage() {
  const val = messageInput.value.trim();
  if (!val) {
    return setFieldError(messageInput, messageError, 'Message is required.');
  }
  if (val.length < 10) {
    return setFieldError(messageInput, messageError, 'Message must be at least 10 characters.');
  }
  return setFieldError(messageInput, messageError, '');
}

nameInput.addEventListener('input', validateName);
emailInput.addEventListener('input', validateEmail);
messageInput.addEventListener('input', validateMessage);

form.addEventListener('submit', (event) => {
  event.preventDefault();
  successBanner.hidden = true;

  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isMessageValid = validateMessage();

  if (isNameValid && isEmailValid && isMessageValid) {
    successBanner.hidden = false;
    form.reset();
    setFieldError(nameInput, nameError, '');
    setFieldError(emailInput, emailError, '');
    setFieldError(messageInput, messageError, '');
  }
});

resetBtn.addEventListener('click', () => {
  successBanner.hidden = true;
  setFieldError(nameInput, nameError, '');
  setFieldError(emailInput, emailError, '');
  setFieldError(messageInput, messageError, '');
});
