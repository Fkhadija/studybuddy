import { useApp } from "../context/AppContext";

export default function TaskCard({ task }){
  const { toggleTask } = useApp();
  return (
    <div className={`task ${task.completed ? "done": ""}`}>
      <div style={{display:"flex", alignItems:"center", gap:"10px"}}>
        <span className="badge">{task.tag}</span>
        <p className="task-title">{task.title}</p>
      </div>
      <button
        className={`btn ${task.completed ? "ghost" : ""}`}
        onClick={() => toggleTask(task.id)}
        aria-label={task.completed ? "Undo task" : "Complete task"}
      >
        {task.completed ? "Undo" : "Done"}
      </button>
    </div>
  );
}
