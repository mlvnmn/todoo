    function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value;

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        ${task}
        <button class="delete-btn">Delete</button>
    `;

    li.querySelector("button").onclick = function () {
        li.remove();
    };

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}