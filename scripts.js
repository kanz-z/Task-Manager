const inputan = document.getElementById("input-field");
const task = document.getElementById("task-list");

function tambahTugas() {
  if (inputan.value === "") {
    let alert = document.getElementById("alert");
    alert.innerText = "Input tidak boleh kosong!";
  } else {
    let li = document.createElement("li");
    li.innerHTML = '<input type="checkbox" class="checkbox" />' + inputan.value;
    task.appendChild(li);
    let span = document.createElement("span");
    span.id = "delete";
    span.innerHTML = "\u00d7";
    li.appendChild(span);
  }
  inputan.value = "";
}

task.addEventListener("click", function (e) {
  if (e.target.tagName === "SPAN") {
    e.target.parentElement.remove();
  }
});
