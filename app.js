// Select DOM elements
const taskName = document.getElementById('taskName');
const taskCategory = document.getElementById('taskCategory');
const taskDeadline = document.getElementById('taskDeadline');
const taskStatus = document.getElementById('taskStatus');
const addTaskBtn = document.getElementById('addTaskBtn');

const filterStatus = document.getElementById('filterStatus');
const filterCategory = document.getElementById('filterCategory');
const applyFilterBtn = document.getElementById('applyFilterBtn');

const taskListBody = document.getElementById('taskList');

// Load tasks from localStorage or initialize
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Save tasks to localStorage
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Check if a task is overdue
function checkOverdue(task) {
  const today = new Date().setHours(0,0,0,0);
  const deadline = new Date(task.deadline).setHours(0,0,0,0);
  if(task.status !== "Completed" && deadline < today) {
    task.status = "Overdue";
  }
}

// Display tasks in table
function displayTasks(filteredTasks = tasks) {
  taskListBody.innerHTML = '';
  filteredTasks.forEach((task, index) => {
    checkOverdue(task);

    const row = document.createElement('tr');

    row.innerHTML = `
      <td>${task.name}</td>
      <td>${task.category}</td>
      <td>${task.deadline}</td>
      <td>
        <span class="status-badge ${task.status.toLowerCase().replace(' ', '-')}">
          ${task.status}
        </span>
      </td>
      <td>
        <select onchange="updateStatus(${index}, this.value)">
          <option value="In Progress" ${task.status === "In Progress" ? "selected" : ""}>In Progress</option>
          <option value="Completed" ${task.status === "Completed" ? "selected" : ""}>Completed</option>
        </select>
      </td>
    `;
    taskListBody.appendChild(row);
  });
  saveTasks();
}

// Add new task
function addTask() {
  const name = taskName.value.trim();
  const category = taskCategory.value.trim();
  const deadline = taskDeadline.value;
  const status = taskStatus.value; // Takes status from dropdown

  if(!name || !category || !deadline) {
    alert('Please fill in all fields.');
    return;
  }

  tasks.push({ name, category, deadline, status });

  taskName.value = '';
  taskCategory.value = '';
  taskDeadline.value = '';
  taskStatus.value = 'In Progress';

  displayTasks();
}

// Update task status
function updateStatus(index, newStatus) {
  tasks[index].status = newStatus;
  displayTasks();
}

// Filter tasks
function applyFilter() {
  let filtered = [...tasks];
  const statusValue = filterStatus.value;
  const categoryValue = filterCategory.value.trim().toLowerCase();

  if(statusValue !== 'All') {
    filtered = filtered.filter(task => task.status === statusValue);
  }
  if(categoryValue) {
    filtered = filtered.filter(task => task.category.toLowerCase().includes(categoryValue));
  }

  displayTasks(filtered);
}

// Event listeners
addTaskBtn.addEventListener('click', addTask);
applyFilterBtn.addEventListener('click', applyFilter);

// Initial display
displayTasks();