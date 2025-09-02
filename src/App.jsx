import React, { useEffect, useState, useRef } from "react";
import { getTasks, addTask, completeTask, deleteTask, sendAiCommand } from "./api/tasks";
import "./styles/App.css";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [aiMessage, setAiMessage] = useState("");
  const [aiLog, setAiLog] = useState([]);
  const aiLogRef = useRef(null); // Ref for AI log container

  // Fetch tasks once on mount
  useEffect(() => { fetchTasks(); }, []);

  // Auto-scroll whenever aiLog updates
  useEffect(() => {
    if (aiLogRef.current) {
      aiLogRef.current.scrollTop = aiLogRef.current.scrollHeight;
    }
  }, [aiLog]);

  const fetchTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      console.error("Failed to fetch tasks:", err);
    }
  };

  const handleAdd = async () => {
    const trimmedTask = newTask.trim();
    if (!trimmedTask) return;
    if (tasks.some(t => t.description === trimmedTask)) return; // Prevent duplicates

    try {
      await addTask(trimmedTask);
      setNewTask("");
      await fetchTasks();
    } catch (err) {
      console.error("Failed to add task:", err);
    }
  };

  const handleComplete = async (id) => {
    try {
      await completeTask(id);
      await fetchTasks();
    } catch (err) {
      console.error("Failed to complete task:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      await fetchTasks();
    } catch (err) {
      console.error("Failed to delete task:", err);
    }
  };

  const handleAiCommand = async () => {
    if (!aiMessage.trim()) return;

    const userText = aiMessage.trim();
    setAiLog(prev => [...prev, { type: "user", text: userText }]);
    setAiMessage("");

    try {
      const res = await sendAiCommand(userText);

      // Execute AI action only once
      switch (res.function) {
        case "addTask":
          if (res.task?.description && !tasks.some(t => t.description === res.task.description)) {
            await addTask(res.task.description);
          }
          break;
        case "completeTask":
          if (res.task?.id) await completeTask(res.task.id);
          break;
        case "deleteTask":
          if (res.task_id) await deleteTask(res.task_id);
          break;
        default:
          break;
      }

      await fetchTasks();

      // AI response text
      let aiText = "🤔 I didn't understand that.";
      if (res.function === "addTask") aiText = `✅ Added "${res.task.description}"`;
      else if (res.function === "completeTask") aiText = `✅ Completed task #${res.task.id}`;
      else if (res.function === "deleteTask") aiText = `🗑️ Deleted task #${res.task_id}`;
      else if (res.function === "viewTasks") {
        aiText = res.tasks && res.tasks.length
          ? res.tasks.map(t => `#${t.id} - ${t.description} ${t.completed ? "(Completed)" : ""}`).join("\n")
          : "No tasks found.";
      }

      setAiLog(prev => [...prev, { type: "ai", text: aiText }]);
    } catch {
      setAiLog(prev => [...prev, { type: "ai", text: "❌ Failed to contact AI" }]);
    }
  };

  return (
    <div className="container">
      <div className="flex-container">
        {/* Left: Tasks */}
        <div className="left-column">
          <h2>My Tasks</h2>
          <div className="input-group">
            <input
              type="text"
              value={newTask}
              onChange={e => setNewTask(e.target.value)}
              placeholder="Enter a task"
              onKeyDown={e => e.key === "Enter" && handleAdd()}
            />
            <button onClick={handleAdd}>Add Task</button>
          </div>
          <ul>
            {tasks.map(task => (
              <li key={task.id}>
                <span className={task.completed ? "completed" : ""}>{task.description}</span>
                {!task.completed && <button onClick={() => handleComplete(task.id)}>Complete</button>}
                <button onClick={() => handleDelete(task.id)}>Delete</button>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: AI */}
        <div className="right-column">
        <h2>AI Assistant</h2>

        <div className="input-group">
          <input
            type="text"
            value={aiMessage}
            onChange={e => setAiMessage(e.target.value)}
            placeholder="Ask AI to manage your tasks..."
            onKeyDown={e => e.key === "Enter" && handleAiCommand()}
          />
          <button onClick={handleAiCommand}>Send</button>
        </div>

        {/* Chat box */}
        <div className="ai-log" ref={aiLogRef}>
          {aiLog.map((log, idx) => (
            <div key={idx} className={`ai-log-entry ${log.type}`}>
              <p><strong>{log.type === "user" ? "You" : "AI"}:</strong> {log.text}</p>
            </div>
          ))}
        </div>
      </div>
      </div>
    </div>
  );
}
