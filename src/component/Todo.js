import React, { useState } from "react";
import "./Todo.css";
import ListTasks from "./ListTasks";
import AddTask from "./AddTask";


const Todo = () => {
  const [tasks, setTasks] = useState([]);

  // ADD TASK (no empty task)
  const addTask = (title) => {
    if (!title.trim()) return;
    setTasks([...tasks, { title, completed: false }]);
  };

  // DELETE ONLY IF SELECTED
  const removeTask = (index) => {
    if (!tasks[index].completed) {
      alert("Please select the task before deleting");
      return;
    }
    setTasks(tasks.filter((_, i) => i !== index));
  };

  // CHECKBOX TOGGLE
  const toggleTask = (index) => {
    setTasks(tasks.map((task, i) =>
      i === index ? { ...task, completed: !task.completed } : task
    ));
  };

  return (
    <div className="todo-container" >
    
      <div className="header">TODOLIST</div>

      <AddTask addTask={addTask} />

      <div className="tasks">
        {tasks.map((task, index) => (
          <ListTasks
            key={index}
            task={task}
            index={index}
            removeTask={removeTask}
            toggleTask={toggleTask}
          />
        ))}
      </div>
    
    </div>
  );
};

export default Todo;

