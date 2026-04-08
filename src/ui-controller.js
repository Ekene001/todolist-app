import { todoTask } from "./todo.js";

export const uiController = (() => {
  const renderTask = () => {
    const tasks = todoTask.getTask();
    const todolistContainer = document.getElementById("todo-listContainer");
    todolistContainer.innerHTML = "";

    if (tasks.length === 0) {
      const message = document.createElement("p");
      message.textContent = "no task added";
      todolistContainer.append(message);
    } else {
      tasks.forEach((task, index) => {
        const card = document.createElement("div");
        card.classList.add("task-card");
        const dueDateDisplay = task.dueDate ? `<span class="task-due">📅 ${task.dueDate}</span>` : '';
        card.innerHTML = `<div class='card-content'><h2>${task.title}</h2><p>${task.description}</p><div class='task-meta'><span class='task-priority priority-${task.priority}'>${task.priority}</span>${dueDateDisplay}</div></div>`;

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.classList.add('task-check')
        checkbox.dataset.index = index;
        checkbox.checked = task.isCompleted;

        const deleteBtn = document.createElement("button");
        deleteBtn.classList.add("delete-btn");
        deleteBtn.dataset.index = index;
        deleteBtn.innerHTML = '🗑️';

        card.append(checkbox, deleteBtn);
        todolistContainer.append(card);
      });
    }
  };

  return {
    renderTask,
  };
})();
