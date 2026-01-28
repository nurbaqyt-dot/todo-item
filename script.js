const inputText = document.querySelector(".inp");
const buttonPress = document.querySelector("#btn");
const container = document.querySelector(".para");
let cleanAll = document.getElementById("clean");

buttonPress.addEventListener("click", () => {
  if (inputText.value.trim() === "") return;

  const item = document.createElement("div");
  item.className = "flex items-center gap-3";

  const check = document.createElement("input");
  check.type = "checkbox";

  const text = document.createElement("span");
  text.textContent = inputText.value;

  check.addEventListener("change", () => {
    text.classList.toggle("line-through", check.checked);
  });

  item.appendChild(check);
  item.appendChild(text);
  container.appendChild(item);

  inputText.value = "";
});
cleanAll.addEventListener("click", () => {
  container.innerHTML = "";
});
