// ===== ドロワーメニュー =====

const drawer = document.querySelector('#drawer');
const drawerButton = document.querySelector('#drawer-open');

drawerButton.addEventListener('click', () => {
  drawer.classList.toggle('is-open');

  // ボタンの見た目（三本線と×）は、CSS が aria-expanded の値を見て切り替えている
  if (drawer.classList.contains('is-open')) {
    drawerButton.setAttribute('aria-expanded', 'true');
  } else {
    drawerButton.setAttribute('aria-expanded', 'false');
  }
});
