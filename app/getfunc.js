
import { addlist } from "./app.js";
export function renderTodos() {
  addlist.innerHTML = ""; 

  todos.forEach((todo, index) => {
    const newitem = document.createElement("div");
    newitem.classList.add("newitem2");

    const btn2 = document.createElement("div");
    btn2.classList.add("btn2");

    const textSpan = document.createElement("span");
    textSpan.textContent = todo.text;
    if (todo.completed) {
      textSpan.classList.add("completed");
    }
    newitem.appendChild(textSpan);
    



    const check = document.createElement("button");
    check.innerHTML = "✔️";
    check.classList.add("check");
    check.disabled = todo.completed;

    check.addEventListener("click", () => {
      todo.completed = !todo.completed;
      textSpan.classList.toggle("completed");
      check.disabled = todo.completed;
      edit.disabled = todo.completed;
      Delete.disabled = todo.completed;
      saveTodos();
    });

    const edit = document.createElement("button");
    edit.innerHTML = "✏️";
    edit.classList.add("edit");
    edit.disabled = todo.completed;

    edit.addEventListener("click", () => {
      const newText = prompt("متن جدید را وارد کنید", todo.text);
      if (newText && newText.trim() !== "") {
        todo.text = newText.trim();
        textSpan.textContent = todo.text;
        saveTodos(); 
      }
    });

    const Delete = document.createElement("button");
    Delete.innerHTML = "🗑️";
    Delete.classList.add("delete");
    Delete.disabled = todo.completed;

    Delete.addEventListener("click", () => {
      todos.splice(index, 1);
      saveTodos(); 
      renderTodos(); 
    });

    btn2.appendChild(check);
    btn2.appendChild(edit);
    btn2.appendChild(Delete);

    newitem.appendChild(btn2);
    addlist.appendChild(newitem);
  });
}