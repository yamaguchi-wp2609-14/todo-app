// ===ToDo一覧===
const todos =[
    {id:1, title:'A社MTG', due_date:'2026-11-01', memo:'新サービスの提案。資料は前日までに共有しておく。', is_done: true },

    {id:2, title:'企画書の提出', due_date:'2026-11-04', memo:'来期の新規事業の企画書。営業部の数字を反映してから提出する。。', is_done: false },

    {id:3, title:'外注デザイナー検討', due_date:'2026-11-05', memo:'', is_done: true },

    {id:4, title:'B社アプリ基本設計', due_date:'2026-11-21', memo:'画面一覧と画面遷移図を作る。', is_done: false },

    {id:5, title:'B社アプリMTG', due_date:'2026-11-27', memo:'', is_done: false },

    //  {id:6, title:'C社アプリMTG', due_date:'2026-12-26', memo:'', is_done: true },
]

const todoList = document.querySelector('#todo-list');
const doneList = document.querySelector('#done-list');
const todoHeading = document.querySelector('#todo-heading');
const doneHeading = document.querySelector('#done-heading');

//Todos配列を利用してli要素を作る
todos.forEach((todo)=>{
  const item = createTodoItem(todo.id,todo.title,todo.due_date,todo.memo);
// const item = document.createElement('li');
// //todo-cardクラスをつける
// item.classList.add('todo-card');
// console.log(item);
// //カスタムデータ属性を付与（id,title,due_date,memo）
// item.dataset.id = todo.id;
// item.dataset.title = todo.title;
// item.dataset.dueDate = todo.due_date;
// item.dataset.memo = todo.memo;

//期限切れかどうかチェック
const today = new Date();
today.setHours(0,0,0,0);
const dueDate = new Date(todo.due_date+'T00:00:00');
console.log(today,dueDate);
//li要素の中身を作る

// item.innerHTML=`
//  <label class="todo-check">
//               <input class="checkbox" type="checkbox">
//               <span class="visually-hidden">完了にする</span>
//             </label>
//             <button class="todo-open" type="button">
//               <span class="todo-title">${todo.title}</span>
//               <span class="todo-memo">${todo.memo}</span>
//               <span class="todo-due ${dueDate < today ? 'is-overdue' : ''}">期限：<time datetime="${todo.due_date}">${todo.due_date.replaceAll('-','/')}</time></span>
//             </button>

// `;

//完了と未完了で表示をふりわける
if(todo.is_done){
    //完了
    item.classList.add('is-done');
    item.querySelector('.checkbox').checked = true; //　論理属性の付与
    doneList.append(item);
}else{
  //未完了
  todoList.append(item);
}




// todoList.append(item);
});

// console.log(todoList.children.length);
todoHeading.textContent = `未完了(${todoList.children.length}件)`
doneHeading.textContent = `完了(${doneList.children.length}件)`

//Todo Itemを作る関数　createTodoItem()
// 仮引数(id,title,dueDate,memo)
function createTodoItem(id,title,dueDate,memo){
  console.log(id,title,dueDate,memo)
  const item = document.createElement('li');
//todo-cardクラスをつける
item.classList.add('todo-card');
// console.log(item);
//カスタムデータ属性を付与（id,title,due_date,memo）
item.dataset.id = id;
item.dataset.title = title;
item.dataset.dueDate = dueDate;
item.dataset.memo = memo;

//li要素の中身を作る
item.innerHTML=`
 <label class="todo-check">
              <input class="checkbox" type="checkbox">
              <span class="visually-hidden">完了にする</span>
            </label>
            <button class="todo-open" type="button">
              <span class="todo-title">${title}</span>
              <span class="todo-memo">${memo}</span>
              <span class="todo-due">期限：<time datetime="${dueDate}">${dueDate.replaceAll('-','/')}</time></span>
            </button>

`;

return item;

}