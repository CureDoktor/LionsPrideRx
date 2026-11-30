import Image from "next/image";
import { useRouter } from "next/router";
import { useRef } from "react";
import s from "./Home.module.scss";
import { useInView, useScrollProgress } from "./hooks";
import coverSrcDesktop from "@public/img/home/treatments-desktop.png";
import treatment1 from "@public/img/home/treatment-1.png";
import treatment2 from "@public/img/home/treatment-2.png";
import treatment3 from "@public/img/home/treatment-3.png";
import treatment4 from "@public/img/home/treatment-4.png";

const CARDS = [
  {
    id: 1,
    image: treatment1,
    title: "Erectile Dysfunction",
    description:
      "Lion’s Pride Rx makes erectile dysfunction treatments simple, convenient, affordable. Get the right treatment for erectile dysfunction with US-licensed physicians and FDA-approved medication at the comfort and privacy of your home.",
  },
  {
    id: 2,
    image: treatment2,
    title: "Men’s Hair Loss",
    description:
      "Lion’s Pride Rx offers premium US-made treatments for male-pattern hair loss (androgenic alopecia) completely online.",
  },
  {
    id: 3,
    image: treatment3,
    title: "Testosterone",
    description:
      "Lion’s Pride Rx offers premium, nonsteroidal US-made treatments that help men to boost testosterone levels, and maintain optimal hormone balance for improved mood, libido, and muscle performance.",
  },
  {
    id: 4,
    image: treatment4,
    title: "Weight Loss",
    description:
      "Lion’s Pride Rx offers advanced weight loss compound treatments to help men and women achieve healthy weight goals.",
  },
];

export default function Treatments() {
  const router = useRouter();
  const [ref, inView] = useInView();
  const [cardsRef, cardsIn] = useInView({ margin: "0px 0px -8% 0px" });
  const coverRef = useRef(null);
  const coverImgRef = useRef(null);

  useScrollProgress(coverRef, (p) => {
    if (!coverImgRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Slow drift: image scales down to rest and pans as the band crosses the viewport.
    coverImgRef.current.style.transform = `translate3d(0, ${(p - 0.5) * -60}px, 0) scale(${1.18 - p * 0.12})`;
  });

  return (
    <section className={s.treatments}>
      <div className={s.cover} ref={coverRef}>
        <div className={s.coverImg} ref={coverImgRef}>
          <Image src={coverSrcDesktop} alt="Treatments cover" fill sizes="100vw" />
        </div>
        <div className={s.coverShade} />
      </div>

      <div className={s.container}>
        <div className={s.treatHead} ref={ref} data-visible={inView}>
          <p className={s.eyebrow}>02 — Our treatments</p>
          <h2 className={s.h2}>
            <span className={s.underline}>LionsPrideRx</span> makes men’s health simpler, more
            convenient, and affordable.
          </h2>
          <button
            type="button"
            className={s.btnPrimary}
            onClick={() => router.push("/transition-page")}
          >
            <span>Explore treatments</span>
            <svg className={s.btnArrow} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>

        <div className={s.treatCards} ref={cardsRef} data-visible={cardsIn}>
          {CARDS.map((card, i) => (
            <article key={card.id} className={s.treatCard} style={{ "--i": i }}>
              <div className={s.treatCardTop}>
                <span className={s.mono}>Rx {String(i + 1).padStart(3, "0")}</span>
                <span className={s.mono}>Lion’s Pride Rx</span>
              </div>
              <div className={s.treatCardBody}>
                <div className={s.treatImg}>
                  <Image src={card.image} alt="Treatment" fill sizes="120px" />
                </div>
                <div>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </div>
              </div>
              <div className={s.perforation} aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
