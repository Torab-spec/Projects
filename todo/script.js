let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");
let clearBtn = document.getElementById("clearBtn");
const completeTaskList = document.querySelector(".completTaskList");
let isFirstTask = true;
let takeValue = (e) => {
  let finalValue = taskInput.value.trim(); // trim() ==> remove white space
  if (finalValue !== "") {
    // if value is not empty
    isFirstTask ? ((taskList.innerHTML = ""), (isFirstTask = false)) : null;
    let li = document.createElement("li");
    li.className =
      "listItem flex justify-between text-xl border-b border-slate-300";
    li.innerHTML = `
                         <span class="task font-bold py-2 sm:py3 text-xl text-left">${finalValue}</span>
                       <span class="flex md:gap-20 gap-1 text-lg items-center">
                           <button id="doneBtn" class="doneBtn border sm:py-3 sm:px-3 py-2 px-3 bg-purple-300 text-white rounded hover:bg-purple-400 transition cursor-pointer "
                         >
                          ✔️
                         </button>
                         <button id="remBtn" class="remBtn border sm:py-3 sm:px-3 py-2 px-3 bg-red-300 text-white rounded hover:bg-red-400 transition cursor-pointer"
                         >
                          ❌
                         </button>
                      </span>

                             `;
    taskList.appendChild(li);
    taskInput.value = "";
  } else {
    console.log("Enter some value please");
  }
};
taskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    takeValue();
  }
  addBtn.addEventListener("click", (e) => {
    takeValue();
  });
});
// Done & remove button logic
taskList.addEventListener("click", (e) => {
  if (e.target.classList.contains("remBtn")) {
    const targetLi = e.target.closest("li");
    if (targetLi) {
      targetLi.remove();
      checkEmptyList();
    }
  }
  // *********************************
  if (e.target.classList.contains("doneBtn")) {
    const targetLi = e.target.closest("li");
    const taskText = targetLi.querySelector(".task").innerText;
    const completedLi = document.createElement("li");
    completedLi.className = "completeTaskListItem text-left font-bold py-3";
    completedLi.innerHTML = `
                  ${taskText}
                  <hr class="mt-2" />`;
    const completeTaskList = document.querySelector(".completTaskList");
    completeTaskList.appendChild(completedLi);
    targetLi.remove();
    checkEmptyList();
  }
});
function checkEmptyList() {
  if (taskList.children.length === 0) {
    taskList.innerHTML =
      '<li class="py-3 text-2xl font-bold text-left">Enter your task body 🙂</li>';
    isFirstTask = true;
  }
}
clearBtn.addEventListener("click", () => {
  const completeTaskList = document.querySelector(".completTaskList");
  completeTaskList.innerHTML = "";
  completeListText();
  taskList.innerHTML = "";
  checkEmptyList();
});
function completeListText() {
  if (completeTaskList.children.length === 0)
    completeTaskList.innerHTML = `<li class="completeTaskListItem text-left font-bold py-3">
              <span class="taskItem">Your complete task is here 👇</span>
              <hr />
            </li>`;
}
