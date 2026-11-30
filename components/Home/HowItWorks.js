import Link from "next/link";
import { useRef } from "react";
import s from "./Home.module.scss";
import { useInView, useScrollProgress } from "./hooks";

const STEPS = [
  { n: "01", title: "Select your treatment", text: "Choose from FDA-approved medication for ED, hair loss, testosterone and weight loss." },
  { n: "02", title: "Complete online health evaluation", text: "A short questionnaire, about 3 minutes, reviewed by a US-licensed physician." },
  { n: "03", title: "Finalize your order", text: "Secure checkout, then discreet shipping from a US-based pharmacy, with monthly refills." },
];

export default function HowItWorks() {
  const [ref, inView] = useInView();
  const railRef = useRef(null);
  const fillRef = useRef(null);
  useScrollProgress(railRef, (p) => {
    if (!fillRef.current) return;
    // Fill runs over the middle of the pass so it completes while visible.
    const t = Math.min(1, Math.max(0, (p - 0.2) / 0.5));
    fillRef.current.style.transform = `scaleY(${t})`;
  });
  return (
    <section className={s.how} ref={ref} data-visible={inView}>
      <div className={s.container}>
        <div className={s.howGrid}>
          <div className={s.howHead}>
            <p className={s.eyebrow}>05 — How it works</p>
            <h2 className={s.h2}>Here’s how it works</h2>
            <Link href="/how-it-works" className={s.textLink}>
              Read the full process
            </Link>
          </div>
          <ol className={s.howSteps} ref={railRef}>
            <span className={s.howRail} aria-hidden="true">
              <span ref={fillRef} />
            </span>
            {STEPS.map((step, i) => (
              <li key={step.n} style={{ "--i": i }}>
                <span className={s.howNum}>{step.n}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
