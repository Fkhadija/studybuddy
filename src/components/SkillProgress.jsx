import React, { useEffect, useRef } from "react";

export default function SkillProgress({ skill }){
  const barRef = useRef(null);
  useEffect(() => {
    const el = barRef.current;
    requestAnimationFrame(() => {
      el.style.width = skill.level + "%";
    });
  }, [skill.level]);

  return (
    <div className="card" style={{padding:"14px"}}>
      <div style={{display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:8}}>
        <strong>{skill.name}</strong>
        <span className="subtle">{skill.level}%</span>
      </div>
      <div className="progress"><div ref={barRef} className="bar" /></div>
    </div>
  );
}
