// ===== ログイン =====

const loginForm = document.querySelector('#login-form');
const emailInput = document.querySelector('#email');
const emailError = document.querySelector('#email-error');
const passwordInput = document.querySelector('#password');
const passwordError = document.querySelector('#password-error');

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();
  let isValid = true;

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

  // 送信先（PHP）はまだないので、一覧の画面に移るだけにする
  if (isValid) {
    location.href = './index.html';
  }
});
