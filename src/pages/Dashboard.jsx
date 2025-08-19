import TaskCard from "../components/TaskCard";
import SkillProgress from "../components/SkillProgress";
import { useApp } from "../context/AppContext";

export default function Dashboard(){
  const { tasks, skills } = useApp();
  const upcoming = tasks.filter(t => !t.completed).slice(0,3);

  return (
    <main className="container">
      <section className="hero">
        <div className="hero-inner">
          <h2>Welcome back 👋</h2>
          <p>Organise tes révisions, boosts tes compétences, et reste motivé chaque jour.</p>
        </div>
      </section>

      <div className="grid grid-2" style={{marginTop:16}}>
        <div>
          <h3 className="section-title">Tâches à venir</h3>
          <div className="grid" style={{gridTemplateColumns:"1fr", gap:12}}>
            {upcoming.length ? upcoming.map(t => <TaskCard key={t.id} task={t} />)
              : <div className="card subtle">Aucune tâche à venir ✨</div>}
          </div>
        </div>

        <div>
          <h3 className="section-title">Progression compétences</h3>
          <div className="grid" style={{gridTemplateColumns:"1fr", gap:12}}>
            {skills.map(s => <SkillProgress key={s.id} skill={s} />)}
          </div>
        </div>
      </div>
    </main>
  );
}
