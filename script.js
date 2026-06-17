const inp = document.querySelector("input");
const btn = document.querySelector("#add");
const task = document.querySelector(".task")


btn.addEventListener("click",()=>{
    const value = inp.value;
    if(value.trim() ==="") return;

    const taskItem = document.createElement("div");
    taskItem.id = "list-contaner";

    taskItem.innerHTML = `
                <h3 class="task-text">${value}</h3>
                <div class="btn">
                    <button class="edit">Edit</button>
                    <button class="delete">Delete</button>
                </div>
    `;
    task.appendChild(taskItem);

    inp.value = "";
})

task.addEventListener("click", (e) => {
    
    if(e.target.classList.contains("delete")){
        const taskItem = e.target.closest("#list-contaner");
        taskItem.remove();
    }

    if(e.target.classList.contains("edit")){
        const taskItem = e.target.closest("#list-contaner");
        const taskText = taskItem.querySelector(".task-text");
        const updateTask = prompt("Update Task:",taskText.textContent);
    

        if(updateTask && updateTask.trim() !== ""){
            taskText.textContent = updateTask;
        };
    };
});