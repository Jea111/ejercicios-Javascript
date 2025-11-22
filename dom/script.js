function TodoList() {
  const button = document.querySelector("#agregarBtn");

  button.addEventListener("click", () => {
    var input = document.querySelector("#tareaInput").value;
    const list = document.querySelector("#lista");

    const listNew = document.createElement("li");
    if (input === "") {
      console.log("es un string vacio");
    } else {
      listNew.innerHTML = `
            <li>${input}
            <button class='deleteBtn'>
                Eliminar tarea
            </button>
            </li>
        `;
      list.appendChild(listNew);
      input.value = "";
    }
    localStorage(list);
  });
}
TodoList();

document.querySelector("#lista").addEventListener("click", (e) => {
  if (e.target.classList.contains("deleteBtn")) {
    // e.target = el botón
    // e.target.parentElement =  el <li> que lo contiene
    e.target.parentElement.remove();
  }
});
