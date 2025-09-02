const API_URL = "http://127.0.0.1:5000/tasks";

// Get all tasks
export const getTasks = async () => {
  const res = await fetch(API_URL);
  return res.json();
};

// Add a new task
export const addTask = async (description) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ description }),
  });
  return res.json();
};

// Complete a task
export const completeTask = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, { method: "PUT" });
  return res.json();
};

// Delete a task
export const deleteTask = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  return res.json();
};

// Send AI command
export const sendAiCommand = async (message) => {
  const res = await fetch("http://127.0.0.1:5000/ai", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message }),
  });
  const aiResponse = await res.json();

  // Convert AI response to a format React can handle
  // AI returns: { function: "addTask" | "completeTask" | "deleteTask" | "viewTasks", task?, task_id? }
  if (aiResponse.function === "viewTasks") {
    const tasksList = await getTasks();
    return {
      function: "viewTasks",
      tasks: tasksList.map(t => ({
        id: t.id,
        description: t.description,
        completed: t.completed
      }))
    };
  }

  return aiResponse;
};
