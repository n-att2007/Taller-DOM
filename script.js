const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');
function createTaskElement(taskText) {
    const taskItem = document.createElement('li');
    taskItem.className = 'task-item';
    
    const taskTextSpan = document.createElement('span');
    taskTextSpan.textContent = taskText;
    
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Eliminar';
    
    deleteBtn.addEventListener('click', function() {
        taskItem.remove();
        saveTasks();
    });
    
    taskItem.appendChild(taskTextSpan);
    taskItem.appendChild(deleteBtn);
    taskList.appendChild(taskItem);
    saveTasks();
}
addTaskBtn.addEventListener('click', function() {
    const taskText = taskInput.value.trim();
    
    if (taskText !== '') {
        createTaskElement(taskText);
        taskInput.value = '';
}
});
function saveTasks() {
    const taskItems = document.querySelectorAll('.task-item');
    const tasks = [];
    
    taskItems.forEach(function(taskItem) {
        const taskText = taskItem.querySelector('span').textContent;
        tasks.push(taskText);
    });
    
    localStorage.setItem('tasks', JSON.stringify(tasks));
}
function loadTasks() {
    const savedTasks = localStorage.getItem('tasks');
    
    if (savedTasks) {
        const tasks = JSON.parse(savedTasks);
        
        tasks.forEach(function(taskText) {
            createTaskElement(taskText);
        });
    }
}
loadTasks();