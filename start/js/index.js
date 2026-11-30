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

// //削除ボタンをクリックしたら
const deleteBtn = item.querySelector('.delete-button');
console.log(deleteBtn)

deleteBtn.addEventListener('click',()=>{
  
// //Todoが消える
item.remove();
// //件数が更新され
 updateCounts();

});
// //完了・未完了の切り替え
const checkbox = item.querySelector('.checkbox');
checkbox.addEventListener('change',(event)=>{
  setTodoDone(item,event.target.checked);
});


return item;
}

// todoList.addEventListener('change',(event)=> {
//   // console.log(event.target.closest('.todo-card'));
//   if(event.target.type !== 'checkbox'){
//     return;
//   }
//   setTodoDone(event.target.closest('.todo-card'),event.target.checked);
// });

// doneList.addEventListener('change',(event)=> {
//   // console.log(event.target.closest('.todo-card'));
//   if(event.target.type !== 'checkbox'){
//     return;
//   }
//   setTodoDone(event.target.closest('.todo-card'),event.target.checked);
// });


// handleTodoCheckbox(todoList);
// handleTodoCheckbox(doneList);


// function handleTodoCheckbox(list){
//   list.addEventListener('change',(event)=>{
//     if(event.target.type !== 'checkbox'){
//     return;
//   }
//   setTodoDone(event.target.closest('.todo-card'),event.target.checked);
//   })
// }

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


//　===== タスク追加　=====
// 以下を初期表示のコードの後に追加します。
const addOpenButton = document.querySelector('#add-open'); // ＋ボタンを取得します。
const addModal = document.querySelector('#add-modal'); // 追加モーダルを取得します。
const addForm = document.querySelector('#add-form'); // 追加フォームを取得します。
const addTitle = document.querySelector('#add-title'); // タイトル入力欄を取得します。
const addDueDate = document.querySelector('#add-due-date'); // 期日入力欄を取得します。
const addMemo = document.querySelector('#add-memo'); // メモ入力欄を取得します。
const addTitleError = document.querySelector('#add-title-error'); // タイトルのエラー表示欄を取得します。
const addDueDateError = document.querySelector('#add-due-date-error'); // 期日のエラー表示欄を取得します。
const addMemoError = document.querySelector('#add-memo-error'); // メモのエラー表示欄を取得します。
let nextId = Math.max(...todos.map((todo) => todo.id)) + 1; // 登録済みの最大番号に1を足して、次の番号にします。

function clearAddErrors() { // 追加フォームのエラー表示を消す関数です。
  clearError(addTitle, addTitleError); // タイトル欄のエラーを消します。
  clearError(addDueDate, addDueDateError); // 期日欄のエラーを消します。
  clearError(addMemo, addMemoError); // メモ欄のエラーを消します。
}

function escapeHtml(text) { // 入力文字がHTMLとして解釈されないようにする関数です。
  const escapeMap = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }; // HTMLで特別な意味を持つ文字の変換表です。
  return text.replace(/[&<>"']/g, (character) => escapeMap[character]); // 該当する文字を安全な文字列に置き換えます。
}

addOpenButton.addEventListener('click', () => { // ＋ボタンが押されたときの処理を登録します。
  addForm.reset(); // 前回入力した値を消します。
  clearAddErrors(); // 前回のエラー表示を消します。
  addModal.showModal(); // 追加モーダルを開きます。
});

addForm.addEventListener('submit', (event) => { // フォームが送信されたときの処理を登録します。
  event.preventDefault(); // ページが移動・再読み込みされるのを止めます。
  const title = addTitle.value.trim(); // タイトルを取得し、前後の空白を取り除きます。
  const dueDate = addDueDate.value; // 期日を取得します。
  const memo = addMemo.value.trim(); // メモを取得し、前後の空白を取り除きます。
  clearAddErrors(); // 古いエラー表示を消します。

  if (!title) { // タイトルが空かどうかを調べます。
    showError(addTitle, addTitleError, 'タイトルを入力してください。'); // 空ならタイトルのエラーを表示します。
  }

  if (!dueDate) { // 期日が空かどうかを調べます。
    showError(addDueDate, addDueDateError, '期日を選択してください。'); // 空なら期日のエラーを表示します。
  }

  if (!title || !dueDate) { // タイトルか期日のどちらかが空なら調べます。
    return; // Todoを追加せず、ここで処理を終えます。
  }

  const item = createTodoItem(nextId, escapeHtml(title), dueDate, escapeHtml(memo)); // 入力値からTodoのli要素を作ります。
  setTodoDone(item, false); // 既存の関数を使い、Todoを未完了リストに入れます。
  nextId += 1; // 次に使う番号を1つ増やします。
  addModal.close(); // モーダルを閉じます。
  addForm.reset(); // 次に開いたときのために入力欄を空にします。
});

// const deleteBtn = document.querySelectorAll('.delete-button');
// console.log(deleteBtn);

// deleteBtn.forEach((btn)=>{
//   btn.addEventListener('click',()=>{
//     console.log(`ID${btn.parentElement.dataset.id}の削除ボタンがクリックされました`);
//   });
// });

