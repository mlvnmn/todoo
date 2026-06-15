function addTask() {

    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task");
        return;
    }


    let li = document.createElement("li");


    // Get current date and time
    let currentTime = new Date().toLocaleString();


    li.innerHTML = `
        <div class="task-text">${task}</div>
        <div class="time">
            Created: ${currentTime}
        </div>

        <div class="buttons">
            <button class="complete">
                Complete
            </button>

            <button class="delete">
                Delete
            </button>
        </div>
    `;


    // Complete button
    li.querySelector(".complete")
      .onclick = function() {
        li.classList.toggle("completed");
    };


    // Delete button
    li.querySelector(".delete")
      .onclick = function() {
        li.remove();
    };


    document
        .getElementById("taskList")
        .appendChild(li);


    input.value = "";
}