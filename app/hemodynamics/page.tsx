import Link from "next/link";
import type { Metadata } from "next";
import { Tracing, Practice } from "./lessons";
import styles from "./guide.module.css";

const title = "Hemodynamics | Jethro Chu";
const description = "Learn to read Swan-Ganz pressure waveforms and interpret filling pressure, cardiac output, and vascular resistance.";
export const metadata: Metadata = {
  title, description, alternates: { canonical: "/hemodynamics" },
  openGraph: { title, description, url: "/hemodynamics" }, twitter: { title, description }
};

export default function Hemodynamics() {
  return <main id="main" className={styles.page}><div className={styles.wrap}>
    <header className={styles.header}><Link href="/">Jethro Chu</Link><nav aria-label="Guide sections"><a href="#waveforms">Waveforms</a><a href="#numbers">Numbers</a><a href="#practice">Practice</a></nav></header>
    <section className={styles.intro}><p className={styles.label}>Pulmonary artery catheterization</p><h1>Hemodynamics</h1><p>Follow a Swan-Ganz catheter through the right heart. Read the pressure at each stop, then put the numbers together.</p></section>
    <section id="waveforms"><h2>Read the waveform</h2><p className={styles.prompt}>Select a tracing to follow the catheter from the right atrium to the pulmonary artery. The final tracing shows the wedge measurement from a branch of that artery.</p><Tracing /></section>
    <section id="numbers" className={styles.section}><h2>Put the numbers together</h2><p>Start with filling pressure. Then ask how much blood moves forward and how much resistance it meets.</p>
    <dl className={styles.rows}>{[
      ["Filling pressure", "PAWP · 6–12 mmHg", "A reliable wedge pressure estimates mean left atrial pressure. An elevated value can point to blood backing up toward the lungs."],
      ["Forward flow", "CI · 2.5–4.0 L/min/m²", "Cardiac output is the volume pumped per minute. Dividing it by body surface area gives the cardiac index. A low index means less blood reaches the body per minute for that patient’s size."],
      ["Vascular resistance", "SVR · 800–1,200 dyn·s/cm⁵", "Systemic vascular resistance describes opposition to flow in the systemic circulation. It often rises with vasoconstriction and falls with vasodilation."]
    ].map(([name,range,detail])=><div key={name}><dt>{name}<small>{range}</small></dt><dd>{detail}</dd></div>)}</dl>
    <p className={styles.note}>Ranges are approximate resting adult values. Interpret pressures at end-expiration with a correctly leveled and zeroed transducer. Ventilation, valve disease, and measurement quality can change their meaning.</p></section>
    <section id="practice" className={styles.section}><h2>Try a bedside case</h2><Practice /></section>
    <footer className={styles.footer}><span>Further reading</span><a href="https://www.merckmanuals.com/professional/cardiovascular-disorders/cardiovascular-tests-and-procedures/cardiac-catheterization">Merck Manual · Cardiac catheterization ↗</a></footer>
  </div></main>;
}
