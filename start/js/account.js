// ===== アカウント設定 =====

const accountForm = document.querySelector('#account-form');
const nameInput = document.querySelector('#name');
const nameError = document.querySelector('#name-error');
const emailInput = document.querySelector('#email');
const emailError = document.querySelector('#email-error');

accountForm.addEventListener('submit', (event) => {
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

  if (isValid) {
    location.href = './index.html';
  }
});

// ===== パスワードの変更 =====

const passwordForm = document.querySelector('#password-form');
const currentInput = document.querySelector('#current-password');
const currentError = document.querySelector('#current-password-error');
const newPasswordInput = document.querySelector('#password');
const newPasswordError = document.querySelector('#password-error');
const newConfirmInput = document.querySelector('#password-confirm');
const newConfirmError = document.querySelector('#password-confirm-error');

passwordForm.addEventListener('submit', (event) => {
  event.preventDefault();
  let isValid = true;

  clearError(currentInput, currentError);
  if (currentInput.value === '') {
    showError(currentInput, currentError, '現在のパスワードを入力してください');
    isValid = false;
  }

  clearError(newPasswordInput, newPasswordError);
  if (newPasswordInput.value === '') {
    showError(newPasswordInput, newPasswordError, '新しいパスワードを入力してください');
    isValid = false;
  }

  clearError(newConfirmInput, newConfirmError);
  if (newConfirmInput.value === '') {
    showError(newConfirmInput, newConfirmError, '新しいパスワード（確認）を入力してください');
    isValid = false;
  }

  if (isValid) {
    location.href = './index.html';
  }
});
