export const todoTask = (() => {
    const todoTaskContainer = [];

    const addTask = (newTask) => {
        todoTaskContainer.push(newTask)
    }
    const deleteTask = (index) => {
        todoTaskContainer.splice(index, 1);
    }

    const getTask = () => {
        return todoTaskContainer.slice()
    }


    return{
        addTask,
        deleteTask,
        getTask
    }

})();