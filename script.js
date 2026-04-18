// Config (Hard-coded values)
const dueDate = "2026-04-17T23:59:59";

// Time Remaining 
function getTimeRemaining() {
    const now = new Date();
    const due = new Date(dueDate);

    const diff = due-now;

    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    // Overdue
    if (diff < 0) {
        const overdueHours = Math.abs(hours);
        if (overdueHours < 1) return "Overdue just now";
        return `Overdue by ${overdueHours} hour${overdueHours > 1 ? "s" : ""}`;
    }

    // Future
    if (days > 1) return `Due in ${days} days`;
    if (days === 1) return "Due tomorrow";
    if (hours > 0) return `Due in ${hours} hour${hours > 1 ? "s" : ""}`;
    if (minutes > 0) return `Due in ${minutes} minute${minutes > 1 ? "s" : ""}`;

    return "Due now";
}

// Update Time in UI
function updateTime() {
    const el = document.querySelector('[data-testid="test-todo-time-remaining"]');

    if (!el) return; // safety check
    el.textContent = getTimeRemaining(dueDate);
}

// Status toggle (Checkbox)
const statusEl = document.querySelector('[data-testid="test-todo-status"]');
function setupStatusToggle() {
    const checkbox = document.querySelector('[data-testid="test-todo-complete-toggle"]');
    

    if (!checkbox || !statusEl) return;
    checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
            statusEl.textContent = "Done";
            statusEl.setAttribute("arial-label", "Done");
        } else {
            statusEl.textContent = "In Progress";
            statusEl.setAttribute("aria-label", "In Progress");
        }
    });
}

// Edit Function
const titleEl = document.querySelector('[data-testid="test-todo-title"]');
const descEl = document.querySelector('[data-testid="test-todo-description"]');
const titleInput = document.querySelector('[data-testid="test-todo-edit-title-input"]');
const descInput = document.querySelector('[data-testid="test-todo-edit-description-input"]');
function setupEdit() {
    const editBtn = document.getElementById("editBtn");

    //Add Edit Mode State
     let isEditing = false;
     const editForm = document.querySelector('[data-testid="test-todo-edit-form"]');

    if (!editBtn || !titleEl) return;
    editBtn.addEventListener("click", () => {
        isEditing = true;
        editForm.classList.remove("hidden-form");
        fillForm();
    });
}


// Pre-form 
function fillForm() {
    titleInput.value = titleEl.textContent;
    descInput.value = descEl.textContent;
}

//Save changes
const saveBtn = document.getElementById("saveBtn");
saveBtn.addEventListener("click", () => {
    const editForm = document.querySelector('[data-testid="test-todo-edit-form"]');
    const newTitle = document.querySelector('[data-testid="test-todo-edit-title-input"]').value;
    const newDesc = document.querySelector('[data-testid="test-todo-edit-description-input"]').value;
    const newPriority = document.querySelector('[data-testid="test-todo-edit-priority-select"]').value;
    const newDate = document.querySelector('[data-testid="test-todo-edit-due-date-input"]').value;

    document.querySelector('[data-testid="test-todo-title"]').textContent = newTitle;
    document.querySelector('[data-testid="test-todo-description"]').textContent = newDesc;
    document.querySelector('[data-testid="test-todo-priority"]'). textContent = newPriority;
    document.querySelector('[data-testid="test-todo-due-date"]').textContent = `Due ${newDate}`;

    editForm.classList.add("hidden-form");
    isEditing = false;
});

//Cancel Button
const cancelBtn = document.getElementById("cancelBtn");
cancelBtn.addEventListener("click", () => {
    const editForm = document.querySelector('[data-testid="test-todo-edit-form"]');
    editForm.classList.add("hidden-form");
    isEditing = false;
});


// Delete Function
function setupDelete() {
    const deleteBtn = document.querySelector(".actions button:last-child");
    const card = document.querySelector('[data-testid="test-todo-card"]');
    

    if (!deleteBtn || !card) return;
    deleteBtn.addEventListener("click", () => {
        const confirmDelete = confirm("Are you sure you want to delete this task?");
        if (confirmDelete) {
            card.remove();
        }
    });
}

//Add Edit Mode State
//let isEditing = false;

//Toggle Edit Mode
//const editBtn = document.querySelector(".actions button:first-child");
//const editBtn = document.getElementById("editBtn");
//const editForm = document.querySelector('[data-testid="test-todo-edit-form"]');

{/*editBtn.addEventListener("click", () => {
    isEditing = true;
    editForm.classList.remove("hidden");
});
*/}

// Status Control
const statusControl = document.getElementById("statusControl");
//const statusEl = querySelector('[data-testid="test-todo-status"]');
statusControl.addEventListener("change", () => {
    const value = statusControl.value;
    

    if (value === "Done") {
        statusEl.textContent = "Done";
        statusEl.setAttribute("aria-label", "Done");
        stopTimer();
        updateTime();
    } else if (value === "In Progress") {
        statusEl.textContent = "In Progress";
        statusEl.setAttribute("aria-label", "In progress");
        timer = setInterval(updateTime, 60000);
    } else {
        statusEl.textContent = "Pending"
        statusEl.setAttribute("aria-label", "Pending");
        timer = setInterval(updateTime, 60000);
    }
});

// Priority indicator
const priorityIndicator = document.querySelector('[data-testid="test-todo-priority-indicator"]');
function updatePriorityIndicator(priority) {
    priorityIndicator.className = "priority-indicator"; // reset

    if (priority === "Low") {
        priorityIndicator.classList.add("low");
    } else if(priority === "medium") {
        priorityIndicator.classList.add("medium");
    } else {
        priorityIndicator.classList.add("high");
    }
};

// Expand toggle
const toggleBtn = document.getElementById("toggleBtn");
const description = document.querySelector(".description");

let isExpand = false;



toggleBtn.addEventListener("click", toggleDescription);
toggleBtn.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleDescription();
    }
});

function toggleDescription() {
    isExpand = !isExpand;
    
    if (isExpand) {
        description.classList.remove("collapsed");
        toggleBtn.textContent = "Show less"
    } else {
        description.classList.add("collapsed");
        toggleBtn.textContent = "Show more";
    }
};

const overdueEl = document.querySelector('[data-testid="test-todo-overdue-indicator"]');

function updateTime() {
    const timeEl = document.querySelector('[data-testid="test-todo-time-remaining"]');
    const statusEl = document.querySelector('[data-testid="test-todo-status"]');
    const statusText = statusEl.textContent;

    //Stop if completed
    if (statusText.includes("Done")) {
        timeEl.textContent = "Completed";
        overdueEl.classList.add("hidden");
        return;
    }

    const result = getTimeRemaining(dueDate);
    timeEl.textContent = result;

    // Show Overdue indicator
    if (result.includes("Overdue")) {
        overdueEl.classList.remove("hidden");
    } else {
        overdueEl.classList.add("hidden");
    }
}

 // Stop Timer when done
let timer = setInterval(updateTime, 60000);
function stopTimer() {
    clearInterval
}

//INIT APP
function init() {
    updateTime(); // initial render
    updatePriorityIndicator()
    setupStatusToggle();
    setupEdit();
    setupDelete();
}
// Run when DOM is ready
document.addEventListener("DOMContentLoaded", init);

