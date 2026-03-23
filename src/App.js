import React from "react";

function App() {

 
  const tasks = [
    { id: 1, title: "Do react task", completed: true },
    { id: 2, title: "attend react class", completed: true },
    { id: 3, title: "push to git hub", completed: true },
     { id:4  , title: "watch lecture videos", completed: true }
  ];

  return (
    <div>
      <h1>My Tasks</h1>

      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            {task.title}
          </li>
        ))}
      </ul>

    </div>
  );
}

export default App;