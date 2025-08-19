import { useState } from "react";
import TaskCard from "../components/TaskCard";
import { useApp } from "../context/AppContext";

export default function Tasks(){
  const { tasks, addTask } = useApp();
  const [title, setTitle] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if(!title.trim()) return;
    addTask(title.trim());
    setTitle("");
  };

  return (
    <main className="container">
      <h2 className="section-title">Tasks</h2>

      <form onSubmit={submit} className="card" style={{display:"grid", gap:12}}>
        <input
          className="input"
          value={title}
          onChange={(e)=>setTitle(e.target.value)}
          placeholder="Nouvelle tâche… (ex: Réviser les hooks React)"
        />
        <div style={{display:"flex", gap:10}}>
          <button className="btn" type="submit">Ajouter</button>
          <button className="btn ghost" type="button" onClick={()=>setTitle("")}>Annuler</button>
        </div>
      </form>

      <div className="grid" style={{marginTop:16}}>
        {tasks.map(t => <TaskCard key={t.id} task={t} />)}
      </div>
    </main>
  );
}
