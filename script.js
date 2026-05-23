const addTaskBtn =
document.getElementById("addTaskBtn");

const taskContainer =
document.getElementById("taskContainer");

const pendingCount =
document.getElementById("pendingCount");

const completedCount =
document.getElementById("completedCount");

const urgentCount =
document.getElementById("urgentCount");


// Load saved tasks
let tasks =
JSON.parse(localStorage.getItem("tasks"))
|| [];


// Add Task
addTaskBtn.addEventListener(
"click",
() => {

    const title =
    document.getElementById("title").value;

    const subject =
    document.getElementById("subject").value;

    const deadline =
    document.getElementById("deadline").value;

    const priority =
    document.getElementById("priority").value;


    if (
        !title ||
        !subject ||
        !deadline ||
        !priority
    ) {
        alert("Please fill all fields!");
        return;
    }

    const task = {
        id: Date.now(),
        title,
        subject,
        deadline,
        priority,
        completed: false
    };

    tasks.push(task);

    displayTasks();

    clearInputs();
}
);


// Time Left Function
function getTimeLeft(deadline) {

    const now = new Date();

    const dueDate =
    new Date(deadline);

    const difference =
    dueDate - now;


    if (difference <= 0) {
        return "Deadline Passed ❌";
    }

    const days =
    Math.floor(
        difference /
        (1000 * 60 * 60 * 24)
    );

    const hours =
    Math.floor(
        (
            difference %
            (1000 * 60 * 60 * 24)
        )
        /
        (1000 * 60 * 60)
    );

    if (days > 0) {
        return `Due in ${days} day(s)`;
    }

    return `Due in ${hours} hour(s)`;
}


// Display Tasks
function displayTasks() {

    taskContainer.innerHTML = "";

    // Empty state
    if (tasks.length === 0) {

        taskContainer.innerHTML = `
            <div class="empty-state">
                <h3>
                No assignments added yet 📚
                </h3>

                <p>
                Add your first task above
                </p>
            </div>
        `;

        updateDashboard();
        return;
    }

    // Loop through tasks
    tasks.forEach(task => {

        const taskCard =
        document.createElement("div");

        taskCard.classList.add(
            "task-card"
        );

        // Completed styling
        if (task.completed) {
            taskCard.classList.add(
                "completed-task"
            );
        }

        // Priority styling
        if (task.priority === "High") {
            taskCard.classList.add("high");

        } else if (
            task.priority === "Medium"
        ) {
            taskCard.classList.add("medium");

        } else {
            taskCard.classList.add("low");
        }

        taskCard.innerHTML = `
            <h3>${task.title}</h3>

            <p>
            <strong>Subject:</strong>
            ${task.subject}
            </p>

            <p>
            <strong>Deadline:</strong>
            ${new Date(
                task.deadline
            ).toLocaleString()}
            </p>

            <p>
            <strong>Time Left:</strong>
            ${getTimeLeft(
                task.deadline
            )}
            </p>

            <p>
            <strong>Priority:</strong>
            ${task.priority}
            </p>

            <p>
            <strong>Status:</strong>
            ${
                task.completed
                ? "Completed ✅"
                : "Pending ⏳"
            }
            </p>

            <div class="btn-group">

                <button
class="complete-btn"
onclick=
"toggleComplete(
${task.id}
)">

${
task.completed
? "Undo"
: "Complete"
}

</button>

                <button
                class="delete-btn"
                onclick=
                "deleteTask(
                ${task.id}
                )">
                Delete
                </button>

            </div>
        `;

        taskContainer.appendChild(
            taskCard
        );
    });

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

    updateDashboard();
}



// Mark Complete
function toggleComplete(id) {

    tasks = tasks.map(task => {

        if (
            task.id === id
        ) {
            task.completed =
            !task.completed;
        }

        return task;
    });

    displayTasks();
}


// Delete Task
function deleteTask(id) {

    tasks = tasks.filter(
        task => task.id !== id
    );

    displayTasks();
}


// Dashboard Update
function updateDashboard() {

    const pending =
    tasks.filter(
        task => !task.completed
    ).length;

    const completed =
    tasks.filter(
        task => task.completed
    ).length;

    const urgent =
    tasks.filter(
        task =>
        task.priority ===
        "High"
        &&
        !task.completed
    ).length;


    pendingCount.textContent =
    pending;

    completedCount.textContent =
    completed;

    urgentCount.textContent =
    urgent;
}


// Clear Inputs
function clearInputs() {

    document.getElementById(
        "title"
    ).value = "";

    document.getElementById(
        "subject"
    ).value = "";

    document.getElementById(
        "deadline"
    ).value = "";

    document.getElementById(
        "priority"
    ).value = "";
}


// Load saved tasks on refresh
displayTasks();
// Dark Mode

const themeToggle =
document.getElementById(
    "themeToggle"
);

themeToggle.addEventListener(
    "click",
    () => {

    document.body.classList.toggle(
        "dark-mode"
    );

    // Save mode
    localStorage.setItem(
        "darkMode",
        document.body.classList.contains(
            "dark-mode"
        )
    );
});

// Load saved theme

if (
    localStorage.getItem(
        "darkMode"
    ) === "true"
) {
    document.body.classList.add(
        "dark-mode"
    );
}