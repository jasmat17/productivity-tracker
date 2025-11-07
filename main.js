document.addEventListener("DOMContentLoaded",() =>{
    
    console.log("complete ur tasks chiga");

    const taskName = document.getElementById("taskName");
    const taskTime = document.getElementById("taskTime");
    const addTaskbtn = document.getElementById("addTask");
    const taskList = document.getElementById("taskList");
    const totalTimeE1 = document.getElementById("totalTime");

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    function renderTasks() {
        taskList.innerHTML = "";
        let total = 0;

        tasks.forEach((task,index) => {
            const li = document.createElement("li");
            li.className = task.done ? "done" : "";
            li.innerHTML = `
                <span>${task.name} - ${task.time} mins </span>
               <div>
                 <button class="toggle">✔</button>
                 <button class="delete">✖</button>
               </div>
            `;
            
            li.querySelector(".toggle").addEventListener("click", () => toggleTask(index))
            li.querySelector(".delete").addEventListener("click", () => deleteTask(index))

            taskList.appendChild(li);
            if (!task.done) total += parseInt(task.time);
        });

        totalTimeE1.textContent = total;
    }

    function saveTasks() {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }

    function addTask() {
        const name = taskName.value.trim();
        const time = parseInt(taskTime.value);

        if (name && time > 0) {
            tasks.push({name, time, done: false});
            saveTasks();
            renderTasks();
            taskName.value = "";
            taskTime.value = "";
        }
    }

    function toggleTask(index) {
        tasks[index].done = !tasks[index].done;
        saveTasks();
        renderTasks();
    }

    function deleteTask(index) {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
    }

    addTaskbtn.addEventListener("click", addTask);
    renderTasks();

});