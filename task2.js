
const body = document.body;


const title = document.createElement("h2");
title.textContent = "My Todo App";


const form = document.createElement("form");


const input = document.createElement("input");
input.placeholder = "Add new todo...";


const addBtn = document.createElement("button");
addBtn.textContent = "Add";


const ul = document.createElement("ul");


form.append(input, addBtn);
body.append(title, form, ul);


form.addEventListener("submit", function (e) {
  e.preventDefault();

  const value = input.value.trim();

  
  if (value === "") {
    
    return;
  }

  
  const li = document.createElement("li");

  const text = document.createElement("span");
  text.textContent = value;


  const doneBtn = document.createElement("button");
  doneBtn.textContent = "Done";

  doneBtn.addEventListener("click", function () {
    text.style.textDecoration =
      text.style.textDecoration === "line-through"
        ? "none"
        : "line-through";
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";

  deleteBtn.addEventListener("click", function () {
    li.remove();
  });

  li.append(text, doneBtn, deleteBtn);
  ul.appendChild(li);

  input.value = "";
});