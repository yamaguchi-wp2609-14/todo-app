// ===== 入力チェックで使う関数 =====

function showError(input, error, message) {
  error.textContent = message;
  input.classList.add('is-error');
}

function clearError(input, error) {
  input.classList.remove('is-error');
  error.textContent = '';
 
}
//正規表現
const str = '12345';
const pattern = /^[1-9]\d{4}$/;
const result = pattern.test(str);
console.log(result); 
