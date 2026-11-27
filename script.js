
// Get HTML elements
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Add task when button is clicked
addBtn.addEventListener("click", function() {

    // Get input value
    const taskText = taskInput.value.trim();

    // Check whether input is empty
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create a new list item
    const li = document.createElement("li");

    // Add task text
    li.textContent = taskText;

    // Display task
    taskList.appendChild(li);

    // Clear input box
    taskInput.value = "";

});
