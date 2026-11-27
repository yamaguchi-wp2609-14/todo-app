// ===== ユーザー登録 =====

const registerForm = document.querySelector('#register-form');
const nameInput = document.querySelector('#name');
const nameError = document.querySelector('#name-error');
const emailInput = document.querySelector('#email');
const emailError = document.querySelector('#email-error');
const passwordInput = document.querySelector('#password');
const passwordError = document.querySelector('#password-error');
const confirmInput = document.querySelector('#password-confirm');
const confirmError = document.querySelector('#password-confirm-error');

registerForm.addEventListener('submit', (event) => {
  event.preventDefault();
  let isValid = true;

  clearError(nameInput, nameError);
  if (nameInput.value === '') {
    showError(nameInput, nameError, 'ユーザー名を入力してください');
    isValid = false;
  }

  clearError(emailInput, emailError);
  if (emailInput.value === '') {
    showError(emailInput, emailError, 'メールアドレスを入力してください');
    isValid = false;
  }

  clearError(passwordInput, passwordError);
  if (passwordInput.value === '') {
    showError(passwordInput, passwordError, 'パスワードを入力してください');
    isValid = false;
  }

  clearError(confirmInput, confirmError);
  if (confirmInput.value === '') {
    showError(confirmInput, confirmError, 'パスワード（確認）を入力してください');
    isValid = false;
  }

  if (isValid) {
    location.href = './index.html';
  }
});
