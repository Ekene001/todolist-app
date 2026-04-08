export const Task = class {
    constructor({id, title, description, priority = 'low', dueDate = '', isCompleted = false}){
        this.id = id;
        this.title = title;
        this.description = description;
        this.priority = priority;
        this.dueDate = dueDate;
        this.isCompleted = isCompleted;
    }

    toggleisCompleted(){
        this.isCompleted = !this.isCompleted;
    }

}