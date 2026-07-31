const allAddTaskButtons = document.querySelectorAll('.add-task');
const allDeleteTaskButtons = document.querySelectorAll('.delete-task');
const allTask = document.querySelectorAll('.task');
const allTasks = document.querySelectorAll('.tasks');
const existingInputs = document.querySelectorAll('input');
const addContainerBtn = document.querySelector('.add-container');
const deleteContainerBtns = document.querySelectorAll('.delete-container');
const taskManager = document.querySelector('.task-manager');

deleteContainerBtns.forEach((deleteContainerBtn) => {
    deleteContainerBtn.addEventListener('click', () => {
        const container = deleteContainerBtn.closest('.task-container');
        container.remove();
    })
})
addContainerBtn.addEventListener('click', () => {
    const title = prompt('Enter new container title :');
    if (title.trim() == '' || !title) {
        return;
    }
    const containerDiv = document.createElement('div');
    const containerTitle = document.createElement('input');
    const taskTop = document.createElement('div');
    const containerDeleteBtn = document.createElement('button');
    const tasksDiv = document.createElement('div');
    const addTaskButton = document.createElement('button');

    containerDiv.classList.add('task-container');
    containerTitle.classList.add('task-title');
    tasksDiv.classList.add('tasks');
    addTaskButton.classList.add('add-task');
    containerDeleteBtn.classList.add('delete-container');
    containerDeleteBtn.setAttribute("title","delete the container");
    taskTop.classList.add('task-top');
    
    containerDeleteBtn.innerText = '×';
    addTaskButton.innerText = '+ Add Task';
    containerTitle.value = title;
    
    containerDeleteBtn.addEventListener('click', () => {
        const container = containerDeleteBtn.closest('.task-container');
        container.remove();
    })
    addTaskButton.addEventListener('click', () => {
        addTask(prompt('Enter new task title:'), addTaskButton.parentElement.querySelector('.tasks'));
    })
    taskTop.append(containerTitle, containerDeleteBtn);
    containerDiv.append(taskTop, tasksDiv, addTaskButton);
    taskManager.append(containerDiv);
    containerDiv.addEventListener('dragover', (e) => {
        e.preventDefault();
        const draggingTask = document.querySelector('.dragging');
        tasksDiv.append(draggingTask);
    })

})
function addDragEvents(taskElement) {
    taskElement.addEventListener('dragstart', () => {
        taskElement.classList.add('dragging');
    });

    taskElement.addEventListener('dragend', () => {
        taskElement.classList.remove('dragging');
    });
}
function addTask(Task, targetTasks) {
    if (Task.trim() == '' || !Task) {
        return;
    }
    const taskDiv = document.createElement('div');
    const taskDesc = document.createElement('input');
    const deleteTaskButton = document.createElement('button');
    taskDiv.id = "task";
    deleteTaskButton.innerText = '×';
    taskDiv.classList.add('task');
    taskDesc.classList.add('task-desc');
    deleteTaskButton.classList.add('delete-task');
    deleteTaskButton.setAttribute("title","delete the task");
    deleteTaskButton.addEventListener('click', () => {
        taskDiv.remove();
    })
    taskDesc.addEventListener('keydown', (e) => {
        if (e.key == 'Enter') {
            taskDesc.blur();
        }
    })
    taskDesc.value = Task;
    taskDiv.append(taskDesc);
    taskDiv.append(deleteTaskButton);
    taskDiv.setAttribute('draggable', true);
    targetTasks.append(taskDiv);
    addDragEvents(taskDiv);
}
allAddTaskButtons.forEach((addTaskButton) => {
    addTaskButton.addEventListener('click', () => {
        addTask(prompt('Enter new task title:'), addTaskButton.parentElement.querySelector('.tasks'));
    })
})
allDeleteTaskButtons.forEach((deleteTaskButton) => {
    deleteTaskButton.addEventListener('click', () => {
        deleteTaskButton.parentElement.remove();
    })
})
allTask.forEach((task) => {
    addDragEvents(task);
})
allTasks.forEach((container) => {
    container.parentElement.addEventListener('dragover', (e) => {
        e.preventDefault();
        const draggingTask = document.querySelector('.dragging');
        container.append(draggingTask);
    })
})
existingInputs.forEach(input => {
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            input.blur();
        }
    });
});