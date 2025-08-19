import { useState } from "react";

export default function Login(){
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if(!email || !pw) return alert("Veuillez remplir vos identifiants.");
    alert("Demo login (à connecter à Firebase plus tard).");
  };

  return (
    <div className="auth-wrap">
      <form className="auth" onSubmit={handleSubmit}>
        <h3 className="title">Login</h3>
        <input className="input" placeholder="Email" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <div style={{height:10}} />
        <input className="input" placeholder="Password" type="password" value={pw} onChange={(e)=>setPw(e.target.value)} />
        <div style={{height:14}} />
        <button className="btn" type="submit" style={{width:"100%"}}>Se connecter</button>
        <div className="helper" role="note">Astuce: Ajoute Firebase Auth pour un vrai système de connexion.</div>
      </form>
    </div>
  );
}
