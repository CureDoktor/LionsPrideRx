import { useRouter } from "next/router";
import { useRef } from "react";
import s from "./Home.module.scss";
import { useScrollProgress } from "./hooks";

const WORDS = "makes men’s health simpler, more convenient, and affordable.".split(" ");

export default function FinalCta() {
  const router = useRouter();
  const ref = useRef(null);
  const wordsRef = useRef([]);
  useScrollProgress(ref, (p) => {
    // Words ink in as the block scrolls through the first half of the viewport.
    const t = Math.min(1, Math.max(0, (p - 0.15) / 0.4));
    const lit = t * WORDS.length;
    wordsRef.current.forEach((el, i) => {
      if (el) el.style.opacity = String(0.16 + 0.84 * Math.min(1, Math.max(0, lit - i)));
    });
  });
  return (
    <section className={s.final} ref={ref}>
      <div className={s.container}>
        <p className={s.eyebrow}>℞ — Start today</p>
        <h2 className={s.finalTitle}>
          <span className={s.finalBrand}>LionsPrideRx</span>{" "}
          {WORDS.map((w, i) => (
            <span key={i} ref={(el) => (wordsRef.current[i] = el)} className={s.finalWord}>
              {w}{" "}
            </span>
          ))}
        </h2>
        <button type="button" className={s.btnLight} onClick={() => router.push("/transition-page")}>
          <span>Explore treatments</span>
          <svg className={s.btnArrow} viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </section>
  );
}
