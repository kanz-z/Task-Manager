const inputan = document.getElementById("input-field");
const task = document.getElementById("task-list");
let alertos = document.getElementById("alert");
const tambah_tugas = document.getElementById("tambahTugas");

function tambahTugas() {
  if (inputan.value.trim() === "") {
    alertos.innerText = "Input tidak boleh kosong!";
  } else {
    alertos.innerText = "";
    const li = document.createElement("li");
    const kotak = document.createElement("input");
    kotak.type = "checkbox";
    kotak.className = "checkbox";
    const teks = document.createElement("p");
    teks.textContent = inputan.value;
    teks.className = "list";
    const hapus = document.createElement("span");
    hapus.className = "delete";
    hapus.innerText = "\u00d7";
    li.append(kotak, teks, hapus);
    task.appendChild(li);
  }
  inputan.value = "";
}

task.addEventListener("click", function (e) {
  if (e.target.tagName === "SPAN") {
    e.target.parentElement.remove();
  }
});

tambah_tugas.addEventListener("click", tambahTugas);
tambah_tugas.addEventListener("click", (event) => {
  console.log(event);
});
