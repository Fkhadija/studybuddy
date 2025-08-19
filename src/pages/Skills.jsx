import { useApp } from "../context/AppContext";
import SkillProgress from "../components/SkillProgress";

export default function Skills(){
  const { skills } = useApp();

  return (
    <main className="container">
      <h2 className="section-title">Skills</h2>
      <p className="subtle" style={{marginBottom:12}}>
        Suis l’évolution de tes compétences et garde un œil sur tes objectifs.
      </p>
      <div className="grid" style={{gridTemplateColumns:"repeat(auto-fit, minmax(260px, 1fr))"}}>
        {skills.map(s => <SkillProgress key={s.id} skill={s} />)}
      </div>
    </main>
  );
}
