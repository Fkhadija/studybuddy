export default function Profile(){
  return (
    <main className="container">
      <h2 className="section-title">Profile</h2>

      <div className="card" style={{display:"grid", gridTemplateColumns:"120px 1fr", gap:16, alignItems:"center"}}>
        <img
          src="https://images.unsplash.com/photo-1544006659-f0b21884ce1d?q=80&w=400&auto=format&fit=crop"
          alt="Avatar"
          width="120" height="120"
          style={{borderRadius:"14px", objectFit:"cover"}}
        />
        <div>
          <h3 style={{margin:"0 0 6px"}}>fouganni khadija</h3>
          <p className="subtle" style={{margin:"0 0 10px"}}>Étudiant en génie informatique</p>
          <div style={{display:"flex", gap:10}}>
            <button className="btn">Edit profile</button>
            <button className="btn ghost">Account</button>
          </div>
        </div>
      </div>

      <div className="grid" style={{marginTop:16, gridTemplateColumns:"repeat(auto-fit, minmax(260px, 1fr))"}}>
        <div className="card">
          <strong>Badges</strong>
          <p className="subtle" style={{marginTop:6}}>Starter • Focus • 7-Day Streak</p>
        </div>
        <div className="card">
          <strong>Stats</strong>
          <p className="subtle" style={{marginTop:6}}>12 tâches complétées cette semaine 🎯</p>
        </div>
        <div className="card">
          <strong>Objectif</strong>
          <p className="subtle" style={{marginTop:6}}>Publier StudyBuddy sur GitHub ce mois-ci</p>
        </div>
      </div>
    </main>
  );
}
