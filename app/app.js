const input = document.querySelector(".text");
const submit = document.querySelector(".submit");
export const addlist = document.querySelector(".check-list");

let todos = JSON.parse(localStorage.getItem("todos")) || [];
import { renderTodos } from "./getfunc.js";

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}



submit.addEventListener("click", (e) => {
  e.preventDefault();

  const text = input.value.trim();

  if (text !== "") {
    const newTodo = {
      text: text,
      completed: false,
    };
    todos.push(newTodo);
    saveTodos(); 
    renderTodos();
    input.value = "";
  } else {
    alert("Add Youre To Do");
  }
});

renderTodos();
