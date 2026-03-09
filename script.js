const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");

function addTask(){

    const taskText = input.value.trim();

    if(taskText === "") return;

    const li = document.createElement("li");

    li.innerHTML = `
        <span>${taskText}</span>
        <button class="delete-btn">X</button>
    `;

    list.appendChild(li);

    input.value = "";

    li.querySelector("span").onclick = function(){
        this.classList.toggle("completed");
    }

    li.querySelector("button").onclick = function(){
        li.remove();
    }
}

input.addEventListener("keypress",function(e){
    if(e.key === "Enter"){
        addTask();
    }
});