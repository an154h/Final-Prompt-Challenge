import React from "react";

export default function TaskItem({ task, onComplete, onDelete }) {
  return (
    <li>
    <span className={task.completed ? "completed" : ""}>{task.description}</span>
    <div>
      <button className="complete-btn" onClick={() => onComplete(task.id)}>
        Complete
      </button>
      <button className="delete-btn" onClick={() => onDelete(task.id)}>
        Delete
      </button>
    </div>
  </li>
  );
}
