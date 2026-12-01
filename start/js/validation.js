// ===== 入力チェックで使う関数 =====

function showError(input, error, message) {
  error.textContent = message;
  input.classList.add('is-error');
}

function clearError(input, error) {
  input.classList.remove('is-error');
  error.textContent = '';
 
}
