import { todoTask } from "./todo.js"

export const storage = (() => {
    //savetask and retreive task
    const saveTask = () => {
        const task = todoTask.getTask()
        const json = JSON.stringify(task)

        localStorage.setItem('todoTask', json)
    }

    const retreiveTask = () => {
        const tasks = localStorage.getItem('todoTask')

        if(!tasks) return[];
        return JSON.parse(tasks)
    }


    return{
        saveTask,
        retreiveTask
    }
})()