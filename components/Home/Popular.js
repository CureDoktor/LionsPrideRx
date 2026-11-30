import Image from "next/image";
import { useRouter } from "next/router";
import { useRef } from "react";
import s from "./Home.module.scss";
import { useInView } from "./hooks";
import slide1Src from "@public/img/viagra-bottle.png";
import slide2Src from "@public/img/cialis-bottle.png";
import slide3Src from "@public/img/finasteride-bottle.png";
import slide4Src from "@public/img/enclomiphene-bottle.png";
import slide5Src from "@public/img/bottle-shred-protocol-2.png";
import starsSrc from "@public/img/home/stars.png";

const SLIDES = [
  { id: 1, name: "Erectile Dysfunction", subheading: "(Sildenafil Citrate)", src: slide1Src },
  { id: 2, name: "Custom Medication", subheading: "(Tadalafil)", src: slide2Src },
  { id: 3, name: "Men's Hair Loss", subheading: "(Generic Propecia)", src: slide3Src },
  { id: 4, name: "Testosterone", subheading: "(Generic Androxal)", src: slide4Src },
  { id: 5, name: "Weight Loss", subheading: "", src: slide5Src },
];
const CHECKS = ["Rx-only tablet", "FREE online consultation", "Discreet shipping", "Monthly refills"];

export default function Popular() {
  const router = useRouter();
  const [ref, inView] = useInView();
  const rowRef = useRef(null);
  const scrollBy = (dir) => {
    const row = rowRef.current;
    if (!row) return;
    const card = row.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 20 : 320;
    row.scrollBy({ left: dir * step, behavior: "smooth" });
  };
  return (
    <section className={s.popular} ref={ref} data-visible={inView}>
      <div className={s.container}>
        <div className={s.popularHead}>
          <div>
            <p className={s.eyebrow}>06 — Most prescribed</p>
            <h2 className={s.h2}>Popular</h2>
          </div>
          <div className={s.arrows}>
            <button type="button" aria-label="Previous" onClick={() => scrollBy(-1)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
            </button>
            <button type="button" aria-label="Next" onClick={() => scrollBy(1)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </button>
          </div>
        </div>
      </div>
      <ul className={s.shelf} ref={rowRef}>
        {SLIDES.map((p, i) => (
          <li key={p.id} className={s.product} style={{ "--i": i }}>
            <div className={s.productTop}>
              <h3>{p.name}</h3>
              {p.subheading && <p className={s.productSub}>{p.subheading}</p>}
              <Image src={starsSrc} alt="Stars" className={s.stars} />
            </div>
            <div className={s.productImg}>
              <Image src={p.src} alt="" fill sizes="220px" />
              <span className={s.productShadow} aria-hidden="true" />
            </div>
            <div className={s.productFoot}>
              <p className={s.productInfo}>Important safety info</p>
              <div className={s.productCtas}>
                <button type="button" className={s.btnSmall} onClick={() => router.push("/transition-page")}>
                  Buy Now
                </button>
                <button type="button" className={s.btnSmallGhost} onClick={() => router.push("/transition-page")}>
                  Learn more
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <div className={s.checksBand}>
        <ul>
          {CHECKS.map((c) => (
            <li key={c}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 12.5l3.6 3.6 7.4-8.2" /></svg>
              {c}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
