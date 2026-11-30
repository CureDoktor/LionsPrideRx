import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";
import s from "./Home.module.scss";
import { useInView } from "./hooks";
import plan1Src from "@public/img/home/plan-1.png";
import plan2Src from "@public/img/home/plan-2.png";
import plan3Src from "@public/img/home/plan-3.png";
import plan4Src from "@public/img/home/plan-4.png";
import plan5Src from "@public/img/home/plan-5.png";

const SLIDES = [
  { id: 1, preHeading: "Erectile dysfunction", heading: ["Trouble", "getting hard?"], src: plan1Src },
  { id: 2, preHeading: "Custom Medication", heading: ["Need more powerful", "customized treatment?"], src: plan2Src },
  { id: 3, preHeading: "Men's Hair Loss", heading: ["Losing or", "thinning hair?"], src: plan3Src },
  { id: 4, preHeading: "Testosterone", heading: ["Looking to raise your", "testosterone levels?"], src: plan4Src },
  { id: 5, preHeading: "Weight Loss", heading: ["Looking to lose", "some weight?"], src: plan5Src },
];

/**
 * Desktop: the section pins and the cards pan horizontally with vertical
 * scroll (transform on the track only). Touch / small screens / reduced
 * motion: a native scroll-snap row, no pinning.
 */
export default function Plans() {
  const router = useRouter();
  const [headRef, headIn] = useInView();
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const barRef = useRef(null);
  const [pinned, setPinned] = useState(false);
  const [height, setHeight] = useState(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 992px) and (prefers-reduced-motion: no-preference)");
    const update = () => setPinned(mq.matches);
    update();
    mq.addEventListener?.("change", update);
    return () => mq.removeEventListener?.("change", update);
  }, []);

  useEffect(() => {
    if (!pinned) {
      setHeight(null);
      if (trackRef.current) trackRef.current.style.transform = "";
      return;
    }
    const section = sectionRef.current;
    const track = trackRef.current;
    let distance = 0;
    let frame = 0;
    const measure = () => {
      distance = Math.max(0, track.scrollWidth - window.innerWidth);
      setHeight(window.innerHeight + distance);
    };
    const update = () => {
      frame = 0;
      const r = section.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
      track.style.transform = `translate3d(${-p * distance}px, 0, 0)`;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onResize = () => {
      measure();
      onScroll();
    };
    measure();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [pinned]);

  return (
    <section
      className={s.plans}
      ref={sectionRef}
      data-pinned={pinned}
      style={pinned && height ? { height } : undefined}
    >
      <div className={s.plansSticky}>
        <div className={s.container}>
          <div className={s.plansHead} ref={headRef} data-visible={headIn}>
            <p className={s.eyebrow}>03 — Personalized plans</p>
            <h2 className={s.h2}>
              Personalized treatment plans from <em>board-certified physicians</em>
            </h2>
          </div>
        </div>
        <div className={s.plansViewport}>
          <ul className={s.plansTrack} ref={trackRef}>
            {SLIDES.map((slide, i) => (
              <li key={slide.id} className={s.planCard}>
                <div className={s.planImg}>
                  <Image src={slide.src} alt="" fill sizes="(min-width: 992px) 380px, 78vw" />
                </div>
                <div className={s.planContent}>
                  <span className={s.planPre}>
                    <span className={s.mono}>{String(i + 1).padStart(2, "0")}</span>
                    {slide.preHeading}
                  </span>
                  <div className={s.planBottom}>
                    <p>
                      {slide.heading[0]}
                      <br /> {slide.heading[1]}
                    </p>
                    <button type="button" onClick={() => router.push("/transition-page")}>
                      Get Started
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        {pinned && (
          <div className={s.container}>
            <div className={s.plansProgress} aria-hidden="true">
              <span ref={barRef} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
