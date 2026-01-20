import React, { useState } from "react";

const AddTask = ({ addTask }) => {
  const [title, setTitle] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    addTask(title.trim());
    setTitle("");
  };

  return (
    <form className="input-container" onSubmit={handleAdd}>
      <input
        className="input"
        type="text"
        placeholder="add a new task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button className="btn" type="submit">
        ADD
      </button>
    </form>
  );
};

export default AddTask;
