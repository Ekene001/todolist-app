import "./style.css";
import { Task } from "./task.js";
import { todoTask } from "./todo.js";
import { storage } from "./storage.js";
import { uiController } from "./ui-controller.js";

export const controller = (() => {
  const loadTask = () => {
    const tasks = storage.retreiveTask();

    tasks.forEach((task) => {
      const newTask = new Task({
        id: task.id || Date.now(),
        title: task.title,
        description: task.description,
        priority: task.priority || 'low',
        dueDate: task.dueDate || '',
        isCompleted: task.isCompleted ?? false,
      });

      todoTask.addTask(newTask);
    });
  };

  const addTask = () => {
    const form = document.getElementById("todo-form");

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const title = document.querySelector("#todo-title").value;
      const description = document.querySelector("#todo-description").value;
      const priority = document.querySelector("#todo-priority").value;
      const dueDate = document.querySelector("#todo-dueDate").value;

      const newTask = new Task({
        id: Date.now(),
        title,
        description,
        priority,
        dueDate,
        isCompleted: false,
      });

      todoTask.addTask(newTask);
      storage.saveTask(todoTask.getTask());
      uiController.renderTask();
      e.target.reset();
    });
  };

  const allClickEventsFunction = () => {
    const taskContainer = document.querySelector("#todo-listContainer");

    taskContainer.addEventListener("click", (e) => {
      const index = Number(e.target.dataset.index);

      if (e.target.classList.contains("delete-btn")) {
        todoTask.deleteTask(index);
        storage.saveTask(todoTask.getTask());
        uiController.renderTask();
      }
      if (e.target.classList.contains("task-check")) {
        todoTask.getTask()[index].toggleisCompleted();
        storage.saveTask(todoTask.getTask());
        uiController.renderTask();
      }
    });
  };

  const init = () => {
    loadTask();
    uiController.renderTask();
    addTask();
    allClickEventsFunction();
  };

  return {
    init,
  };
})();

controller.init()
