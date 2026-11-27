// ===== ToDo一覧 =====

// 最初に表示するデータ。PHP の段階では、データベースから取り出した結果にあたる（並べ替えも PHP の段階で扱う）
const todos = [
  { id: 1, title: 'A社MTG', due_date: '2026-11-01', memo: '新サービスの提案。資料は前日までに共有しておく。', is_done: true },
  { id: 2, title: '企画書の提出', due_date: '2026-11-04', memo: '来期の新規事業の企画書。営業部の数字を反映してから提出する。', is_done: false },
  { id: 3, title: '外注デザイナー検討', due_date: '2026-11-05', memo: '', is_done: true },
  { id: 4, title: 'B社アプリ基本設計', due_date: '2026-11-21', memo: '画面一覧と画面遷移図を作る。', is_done: false },
  { id: 5, title: 'B社アプリMTG', due_date: '2026-11-27', memo: '', is_done: false },
];

const todoList = document.querySelector('#todo-list');
const doneList = document.querySelector('#done-list');
const todoHeading = document.querySelector('#todo-heading');
const doneHeading = document.querySelector('#done-heading');

// 2026-11-20 → 2026/11/20
function formatDate(dateString) {
  return dateString.replaceAll('-', '/');
}

function isOverdue(dateString) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  // 時刻を付けないと世界標準時の0時として扱われるため、日本時間の0時を指定する
  const dueDate = new Date(dateString + 'T00:00:00');
  return dueDate < today;
}

function updateCounts() {
  todoHeading.textContent = `未完了（${todoList.children.length}件）`;
  doneHeading.textContent = `完了（${doneList.children.length}件）`;
}

// 入力された文字を、そのまま innerHTML に入れている。文字が HTML として解釈される問題（XSS）は、PHP の段階で htmlspecialchars() を使って対策する
// 期限切れの赤い表示は、完了した行では CSS で打ち消している
function createTodoItem(id, title, dueDate, memo) {
  const item = document.createElement('li');
  item.classList.add('todo-card');
  item.dataset.id = id;

  item.innerHTML = `
    <label class="todo-check">
      <input class="checkbox" type="checkbox">
      <span class="visually-hidden">完了</span>
    </label>
    <div class="todo-body">
      <span class="todo-title">${title}</span>
      <span class="todo-memo">${memo}</span>
      <span class="todo-due ${isOverdue(dueDate) ? 'is-overdue' : ''}">期限：<time datetime="${dueDate}">${formatDate(dueDate)}</time></span>
    </div>
    <button class="delete-button" type="button" aria-label="削除">
      <i class="fa-regular fa-trash-can" aria-hidden="true"></i>
    </button>
  `;

  return item;
}

// 行を完了・未完了のどちらかのリストに入れる
function setTodoDone(item, isDone) {
  item.querySelector('.checkbox').checked = isDone;

  if (isDone) {
    item.classList.add('is-done');
    doneList.append(item);
  } else {
    item.classList.remove('is-done');
    todoList.append(item);
  }

  updateCounts();
}

// ===== 初期表示 =====

todos.forEach((todo) => {
  const item = createTodoItem(todo.id, todo.title, todo.due_date, todo.memo);
  setTodoDone(item, todo.is_done);
});
