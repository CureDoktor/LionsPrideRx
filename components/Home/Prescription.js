import Image from "next/image";
import { useRouter } from "next/router";
import s from "./Home.module.scss";
import { useInView } from "./hooks";
import placeholderImg from "@public/img/home/cover.png";

const FEATURES = [
  "100% Online healthcare platform",
  "US-licensed physicians",
  "FDA-approved medication",
  "US-based pharmacy",
  "Discreet shipping",
  "Ongoing care",
];

export default function Prescription() {
  const router = useRouter();
  const [ref, inView] = useInView({ margin: "0px 0px -20% 0px" });
  return (
    <section className={s.rx} ref={ref} data-visible={inView}>
      <div className={s.container}>
        <div className={s.sectionHead}>
          <p className={s.eyebrow}>04 — Real solutions made simple</p>
          <h2 className={s.h2}>
            Real Solutions Made Simple <br />
            <em>Your Prescription Needs, now 100% Online</em>
          </h2>
        </div>
        <div className={s.rxGrid}>
          <div className={s.rxImage}>
            <Image src={placeholderImg} alt="" fill sizes="(min-width: 992px) 480px, 100vw" />
            <span className={s.rxImageTag}>
              <span className={s.mono}>Qty</span> Monthly refills
            </span>
          </div>
          <div className={s.rxContent}>
            <h3>Lion’s Pride Rx is your #1 Choice for Convenient and Affordable Medication.</h3>
            <ul className={s.checklist}>
              {FEATURES.map((f, i) => (
                <li key={f} style={{ "--i": i }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="1.5" y="1.5" width="21" height="21" rx="5" className={s.checkBox} pathLength="1" />
                    <path d="M6.5 12.5l3.6 3.6 7.4-8.2" className={s.checkTick} pathLength="1" />
                  </svg>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <div className={s.ctaRow}>
              <button type="button" className={s.btnPrimary} onClick={() => router.push("/transition-page")}>
                <span>Find my treatment</span>
                <svg className={s.btnArrow} viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
              <button type="button" className={s.btnGhost} onClick={() => router.push("/transition-page")}>
                Learn more
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
