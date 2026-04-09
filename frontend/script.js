const API = "http://localhost:5000";

let token = "";

// 🔐 REGISTER
async function register() {
  await fetch(`${API}/auth/register`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      email: document.getElementById("email").value,
      password: document.getElementById("password").value
    })
  });

  alert("Registered!");
}

// 🔐 LOGIN
async function login() {
  const res = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      email: document.getElementById("email").value,
      password: document.getElementById("password").value
    })
  });

  const data = await res.json();
  token = data.token;

  alert("Logged in!");
  fetchTasks();
}

// 📥 FETCH TASKS
async function fetchTasks() {
  if (!token) return;

  document.getElementById("loading").innerText = "Loading...";

  try {
    const res = await fetch(`${API}/tasks`, {
      headers: { "authorization": token }
    });

    const data = await res.json();

    const list = document.getElementById("taskList");
    list.innerHTML = "";

    const search = document.getElementById("searchInput").value.toLowerCase();

    const filtered = data.filter(task =>
      task.title.toLowerCase().includes(search)
    );

    if (filtered.length === 0) {
      list.innerHTML = "No tasks found 😴";
      document.getElementById("loading").innerText = "";
      return;
    }

    filtered.forEach(task => {
      const li = document.createElement("li");

      li.innerHTML = `
        <b>${task.title}</b>
        (${new Date(task.created_at).toLocaleString()})
        ${task.completed ? "✔" : ""}
        <br>
        <button onclick="deleteTask('${task._id}')">Delete</button>
        <button onclick="completeTask('${task._id}')">
          ${task.completed ? "Undo" : "Complete"}
        </button>
      `;

      list.appendChild(li);
    });

  } catch {
    document.getElementById("loading").innerText = "Server Error";
  }

  document.getElementById("loading").innerText = "";
}

// ➕ ADD TASK
async function addTask() {
  const input = document.getElementById("taskInput");
  const title = input.value;

  if (!title) return alert("Enter task!");

  await fetch(`${API}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "authorization": token
    },
    body: JSON.stringify({ title })
  });

  input.value = "";
  fetchTasks();
}

// ❌ DELETE
async function deleteTask(id) {
  if (!confirm("Are you sure?")) return;

  await fetch(`${API}/tasks/${id}`, {
    method: "DELETE",
    headers: { "authorization": token }
  });

  fetchTasks();
}

// ✔ TOGGLE
async function completeTask(id) {
  await fetch(`${API}/tasks/${id}`, {
    method: "PUT",
    headers: { "authorization": token }
  });

  fetchTasks();
}