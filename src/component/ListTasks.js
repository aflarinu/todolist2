import React from "react";

const ListTasks = ({ task, index, removeTask, toggleTask }) => {
  return (
    <div className="task-item">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(index)}
      />

      <span className={task.completed ? "completed" : ""}>
        {task.title}
      </span>

      <button className="dl-btn" onClick={() => removeTask(index)}>
        Delete
      </button>
    </div>
  );
};

export default ListTasks;
