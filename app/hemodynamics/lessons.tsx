"use client";
import { useState } from "react";
import s from "./guide.module.css";

const tracings = [
  { short:"RA", name:"Right atrium", range:"2–6", type:"mean", detail:"Look for two small rises. The a wave follows atrial contraction. The v wave builds as the atrium fills while the tricuspid valve is closed.", scale:10, path:"M0 45 Q8 45 14 30 Q20 20 25 39 Q28 42 31 37 Q34 32 39 49 Q44 57 52 48 Q64 35 72 33 Q76 33 81 46 Q88 55 100 45" },
  { short:"RV", name:"Right ventricle", range:"15–30 / 0–8", type:"systolic / end-diastolic", detail:"The sharp upstroke marks ventricular contraction. Pressure falls close to zero as the ventricle relaxes, then rises slightly during filling.", scale:30, path:"M0 55 Q5 55 9 24 Q12 7 20 8 Q36 8 45 26 Q54 45 60 56 Q65 61 70 59 Q90 58 100 55" },
  { short:"PA", name:"Pulmonary artery", range:"15–30 / 8–15", type:"systolic / diastolic", detail:"Systolic pressure resembles the RV tracing, but diastolic pressure stays higher. Look for the small notch on the downslope as the pulmonic valve closes.", scale:30, path:"M0 41 Q5 41 10 19 Q14 7 22 8 Q34 8 46 22 L53 28 L57 24 Q63 26 70 31 Q85 39 100 41" },
  { short:"PAWP", name:"Wedge pressure", range:"6–12", type:"mean", detail:"With a pulmonary artery branch briefly occluded, the tracing shows delayed atrial waves. Under appropriate conditions, the mean wedge pressure estimates mean left atrial pressure.", scale:20, path:"M0 36 Q8 34 15 27 Q22 20 28 32 Q36 42 45 37 Q58 32 68 23 Q74 20 81 32 Q88 42 100 36" }
];
export function Tracing() {
  const [index, select] = useState(0);
  const t = tracings[index];
  return <div className={s.instrument}>
    <div className={s.switches} role="group" aria-label="Choose a tracing">{tracings.map((item,i)=><button key={item.short} aria-pressed={index===i} onClick={()=>select(i)}><b>{item.short}</b><span>{item.name}</span></button>)}</div>
    <div aria-live="polite"><div className={s.monitor}><div className={s.readout}><strong>{t.name}</strong><span>{t.range} mmHg <small>({t.type})</small></span></div>
    <svg viewBox="0 0 440 91" role="img" aria-label={t.name+" schematic pressure tracing, scale zero to "+t.scale+" millimeters of mercury"} preserveAspectRatio="none">
      {[0,1,2,3,4].map(n=><path key={n} d={`M28 ${14+n*15}h400`} stroke="#375c50" strokeWidth=".6"/>)}
      {Array.from({length:21},(_,i)=><path key={i} d={`M${28+i*20} 14v60`} stroke="#375c50" strokeWidth=".6"/>)}
      {[t.scale,t.scale/2,0].map((v,i)=><text key={i} x="20" y={17+i*30} textAnchor="end" fill="#c0d3ca" fontSize="9">{v}</text>)}
      {[0,1,2,3].map(i=><path key={i} transform={`translate(${28+i*100} 14)`} d={t.path} fill="none" stroke="#92e6be" strokeWidth="2.5" vectorEffect="non-scaling-stroke"/>)}
    </svg><small>Illustrative tracing · Pressure over time</small></div>
    <p className={s.caption}>{t.detail}</p></div>
  </div>;
}

const choices = ["Low circulating volume","Left ventricular pump failure","Systemic vasodilation"];
const reasons = [
  "Volume loss usually lowers filling pressures. Here the wedge pressure is elevated at 24 mmHg. Try again.",
  "Correct. After an infarction, a weak left ventricle can deliver less blood forward while pressure builds upstream. The high SVR fits compensatory vasoconstriction.",
  "Vasodilation would lower SVR. Here SVR is elevated, and the high wedge pressure suggests congestion. Try again."
];
export function Practice() {
  const [pick,setPick]=useState<number|null>(null);
  return <div className={s.case}><p>After a myocardial infarction, a patient is cool and short of breath. Which pattern best fits these readings?</p>
  <dl className={s.vitals}>{[["PAWP","24","mmHg"],["CI","1.7","L/min/m²"],["SVR","1,650","dyn·s/cm⁵"]].map(([key,value,unit])=><div key={key}><dt>{key}</dt><dd>{value}<small>{unit}</small></dd></div>)}</dl>
  <div className={s.answers} role="group" aria-label="Choose the best pattern">{choices.map((choice,i)=><button key={choice} onClick={()=>setPick(i)} aria-pressed={i===pick}>{choice}</button>)}</div>
  <div aria-live="polite">{pick!==null && <p className={s.feedback}>{reasons[pick]}</p>}</div></div>;
}
