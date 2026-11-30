import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";
import s from "./Home.module.scss";
import bottleSrc from "@public/img/viagra-bottle.png";

const HEADLINE = "Lion’s Pride Rx is the #1 Online Portal for Men’s Prescription Medication Needs".split(" ");

const LABEL_FIELDS = [
  ["Prescriber", "US-licensed physician"],
  ["Dispensed by", "US-based pharmacy"],
  ["Medication", "FDA-approved"],
  ["Refills", "Monthly, automatic"],
  ["Shipping", "Discreet, to your door"],
];

function Barcode() {
  // Deterministic pseudo-barcode so SSR and client markup match.
  const bars = [];
  let x = 0;
  const widths = [2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 1, 2, 3, 1, 1, 2, 1, 3, 2, 1];
  widths.forEach((w, i) => {
    if (i % 2 === 0) bars.push(<rect key={i} x={x} y="0" width={w} height="34" />);
    x += w + 1;
  });
  return (
    <svg className={s.barcode} viewBox={`0 0 ${x} 34`} aria-hidden="true" preserveAspectRatio="none">
      {bars}
    </svg>
  );
}

export default function Hero() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const stageRef = useRef(null);
  const bottleRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    // Next frame so the initial (hidden) state paints before we animate.
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Decorative pointer parallax: fine pointers only, no reduced motion.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    let tx = 0, ty = 0, cx = 0, cy = 0, frame = 0;
    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      if (bottleRef.current)
        bottleRef.current.style.transform = `translate3d(${cx * -18}px, ${cy * -14}px, 0) rotate(${cx * -3 + 8}deg)`;
      if (labelRef.current)
        labelRef.current.style.transform = `translate3d(${cx * 10}px, ${cy * 8}px, 0) rotate(${cx * 1.5 - 2}deg)`;
      if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) frame = requestAnimationFrame(tick);
      else frame = 0;
    };
    const onMove = (e) => {
      const r = stage.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5;
      ty = (e.clientY - r.top) / r.height - 0.5;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section className={s.hero} data-ready={ready}>
      <div className={s.heroGrid}>
        <div className={s.heroCopy}>
          <p className={`${s.eyebrow} ${s.heroEyebrow}`}>
            <span className={s.rxGlyph}>℞</span> Men’s prescription portal · 100% online
          </p>
          <h1 className={s.heroTitle}>
            {HEADLINE.map((word, i) => (
              <span className={s.wordMask} key={word + i}>
                <span
                  className={`${s.word} ${word === "#1" ? s.accent : ""}`}
                  style={{ "--i": i }}
                >
                  {word}
                </span>
              </span>
            ))}
          </h1>
          <p className={s.heroSub}>
            {["Simple.", "Affordable.", "Secure."].map((w, i) => (
              <span key={w} style={{ "--i": i }}>
                {w}
              </span>
            ))}
          </p>
          <div className={s.heroActions}>
            <button
              type="button"
              className={s.btnPrimary}
              onClick={() => router.push("/transition-page")}
            >
              <span>Find my treatment</span>
              <svg className={s.btnArrow} viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
            <span className={s.heroNote}>Free online consultation</span>
          </div>
        </div>

        <div className={s.heroStage} ref={stageRef}>
          <div className={s.bottleWrap} ref={bottleRef}>
            <Image
              src={bottleSrc}
              alt="Lion’s Pride Rx prescription bottle"
              className={s.bottle}
              priority
              sizes="(min-width: 992px) 340px, 220px"
            />
          </div>

          <div className={s.labelWrap} ref={labelRef}>
            <article className={s.rxLabel} aria-label="How your prescription works">
              <header className={s.rxLabelHead}>
                <span>Lion’s Pride Rx</span>
                <span className={s.mono}>Rx No. 0001-LPR</span>
              </header>
              <div className={s.rxLabelBody}>
                <p className={s.rxFor}>
                  <span className={s.mono}>Patient</span>
                  <strong>You.</strong>
                </p>
                <p className={s.rxPlan}>Personalized treatment plan</p>
                <dl className={s.rxFields}>
                  {LABEL_FIELDS.map(([k, v], i) => (
                    <div key={k} style={{ "--i": i }}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className={s.rxFoot}>
                  <Barcode />
                  <span className={s.mono}>Rx only</span>
                </div>
              </div>
            </article>
          </div>

          <svg className={s.stamp} viewBox="0 0 200 200" aria-hidden="true">
            <defs>
              <path id="stampCircle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
            </defs>
            <circle cx="100" cy="100" r="96" className={s.stampDisc} />
            <g className={s.stampSpin}>
              <text>
                <textPath href="#stampCircle">
                  FDA-approved medication • US-licensed physicians • US-based pharmacy •
                </textPath>
              </text>
            </g>
            <text x="100" y="118" textAnchor="middle" className={s.stampRx}>
              ℞
            </text>
          </svg>
        </div>
      </div>
    </section>
  );
}
