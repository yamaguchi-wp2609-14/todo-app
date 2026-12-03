// localStorage.setItem('name','やまだ');
console.log(localStorage.getItem('name'));

// ===== ToDo一覧 =====

// 最初に表示するデータ。PHP の段階では、データベースから取り出した結果にあたる（並べ替えも PHP の段階で扱う）
const initialTodos = [
  { id: 1, title: 'A社MTG', due_date: '2026-11-01', memo: '新サービスの提案。資料は前日までに共有しておく。', is_done: true },
  { id: 2, title: '企画書の提出', due_date: '2026-11-04', memo: '来期の新規事業の企画書。営業部の数字を反映してから提出する。', is_done: false },
  { id: 3, title: '外注デザイナー検討', due_date: '2026-11-05', memo: '', is_done: true },
  { id: 4, title: 'B社アプリ基本設計', due_date: '2026-11-21', memo: '画面一覧と画面遷移図を作る。', is_done: false },
  { id: 5, title: 'B社アプリMTG', due_date: '2026-11-27', memo: '', is_done: false },
];

const storageKey = 'todoAppTodos';
const todos = loadTodos();
let nextId = todos.reduce((maxId, todo) => Math.max(maxId, todo.id), 0) + 1;

const todoList = document.querySelector('#todo-list');
const doneList = document.querySelector('#done-list');
const todoHeading = document.querySelector('#todo-heading');
const doneHeading = document.querySelector('#done-heading');

const addModal = document.querySelector('#add-modal');
const addForm = document.querySelector('#add-form');
const addTitleInput = document.querySelector('#add-title');
const addTitleError = document.querySelector('#add-title-error');
const addDueDateInput = document.querySelector('#add-due-date');
const addDueDateError = document.querySelector('#add-due-date-error');
const addMemoInput = document.querySelector('#add-memo');
// const todoList = document.querySelector('#todo-list');

function isValidTodos(data) {
  return Array.isArray(data) && data.every((todo) =>
    todo !== null &&
    typeof todo === 'object' &&
    Number.isInteger(todo.id) &&
    typeof todo.title === 'string' &&
    typeof todo.due_date === 'string' &&
    typeof todo.memo === 'string' &&
    typeof todo.is_done === 'boolean'
  );
}

function loadTodos() {
  try {
    const savedTodos = localStorage.getItem(storageKey);
    if (savedTodos === null) {
      return initialTodos;
    }

    const parsedTodos = JSON.parse(savedTodos);
    if (!isValidTodos(parsedTodos)) {
      throw new Error('保存データの形式が正しくありません。');
    }

    return parsedTodos;
  } catch (error) {
    console.error('ToDoデータを読み込めませんでした。', error);
    return initialTodos;
  }
}

function saveTodos() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(todos));
  } catch (error) {
    console.error('ToDoデータを保存できませんでした。', error);
  }
}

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

  // 行を作るときに、その行のチェックボックスと削除ボタンにイベントを付ける
  item.querySelector('.checkbox').addEventListener('change', (event) => {
    const todo = todos.find((todo) => todo.id === Number(item.dataset.id));
    if (!todo) {
      console.error('完了状態を更新するToDoが見つかりません。');
      return;
    }

    todo.is_done = event.target.checked;
    setTodoDone(item, todo.is_done);
    saveTodos();
  });

  item.querySelector('.delete-button').addEventListener('click', () => {
    const todoIndex = todos.findIndex((todo) => todo.id === Number(item.dataset.id));
    if (todoIndex === -1) {
      console.error('削除するToDoが見つかりません。');
      return;
    }

    todos.splice(todoIndex, 1);
    item.remove();
    updateCounts();
    saveTodos();
  });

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

function openAddModal() {
  addForm.reset();
  clearError(addTitleInput, addTitleError);
  clearError(addDueDateInput, addDueDateError);
  addModal.showModal();
}

// ===== 初期表示とイベントの設定 =====

todos.forEach((todo) => {
  const item = createTodoItem(todo.id, todo.title, todo.due_date, todo.memo);
  setTodoDone(item, todo.is_done);
});

document.querySelector('#add-open').addEventListener('click', () => {
  openAddModal();
});

document.querySelector('#add-close').addEventListener('click', () => {
  addModal.close();
});

addForm.addEventListener('submit', (event) => {
  event.preventDefault();
  let isValid = true;
  // const title = addTitleInput.value.trim();
  // const memo = addMemoInput.value.trim();

  //空または空白文字のみのチェック
  clearError(addTitleInput, addTitleError);

  if (/^\s*$/.test(addTitleInput.value)) {
    showError(addTitleInput, addTitleError, 'タイトルを入力してください');
    isValid = false;
  }

  clearError(addDueDateInput, addDueDateError);
  if (addDueDateInput.value === '') {
    showError(addDueDateInput, addDueDateError, '期日を入力してください');
    isValid = false;
  }

  if (!isValid) {
    return;
  }

  const todo = {
    id: nextId,
    title: addTitleInput.value,
    due_date: addDueDateInput.value,
    memo: addMemoInput.value,
    is_done: false,
  };
  todos.push(todo);
  const item = createTodoItem(todo.id, todo.title, todo.due_date, todo.memo);
  setTodoDone(item, false);
  nextId++;
  saveTodos();

  addModal.close();
});

//blurイベント
// addTitleInput.addEventListener('input',()=>{
//   console.log('タイトルの入力欄で入力されました');
// });

addTitleInput.addEventListener('blur',()=>{
  // console.log('タイトルの入力欄からフォーカスが外れました');
  clearError(addTitleInput, addTitleError);
  if(addTitleInput.value === ''){
    showError(addTitleInput, addTitleError, 'タイトルを入力してください');
  }
});
  // console.log('タイトルの入力欄からフォーカスが外れました');
  addDueDateError.addEventListener('blur',()=>{
  clearError(addDueDateInput, addDueDateError);
  if(addDueDateInput.value === ''){
    showError(addDueDateInput, addDueDateError, '期日を入力してください');
  }

});
 