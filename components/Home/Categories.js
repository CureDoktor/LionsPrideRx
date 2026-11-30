import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";
import s from "./Home.module.scss";
import { useInView } from "./hooks";
import slide1Src from "@public/img/home/slide-1.png";
import slide2Src from "@public/img/home/slide-2.png";
import slide3Src from "@public/img/home/slide-3.png";
import slide4Src from "@public/img/home/slide-4.png";
import slide5Src from "@public/img/home/slide-5.png";

const CATEGORIES = [
  { id: 1, name: "Erectile Dysfunction", tag: "Sildenafil · Tadalafil", src: slide1Src },
  { id: 2, name: "Custom Medication", tag: "Customized treatment", src: slide2Src },
  { id: 3, name: "Men’s Hair Loss", tag: "Finasteride", src: slide3Src },
  { id: 4, name: "Testosterone", tag: "Enclomiphene", src: slide4Src },
  { id: 5, name: "Weight Loss", tag: "Weight loss compounds", src: slide5Src },
];

export default function Categories() {
  const router = useRouter();
  const [ref, inView] = useInView();
  const [active, setActive] = useState(null);
  const listRef = useRef(null);
  const previewRef = useRef(null);

  // Cursor-following preview (desktop, fine pointer). Transform written
  // directly to the element; lerped so it trails the cursor softly.
  useEffect(() => {
    const list = listRef.current;
    const preview = previewRef.current;
    if (!list || !preview) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;
    let tx = 0, ty = 0, cx = 0, cy = 0, frame = 0, first = true;
    const tick = () => {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      preview.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      if (Math.abs(tx - cx) > 0.3 || Math.abs(ty - cy) > 0.3) frame = requestAnimationFrame(tick);
      else frame = 0;
    };
    const onMove = (e) => {
      const r = list.getBoundingClientRect();
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
      if (first) {
        cx = tx;
        cy = ty;
        first = false;
      }
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onLeave = () => {
      first = true;
    };
    list.addEventListener("pointermove", onMove);
    list.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      list.removeEventListener("pointermove", onMove);
      list.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section className={s.categories} ref={ref} data-visible={inView}>
      <div className={s.container}>
        <div className={s.sectionHead}>
          <p className={s.eyebrow}>01 — Find your treatment</p>
          <h2 className={s.h2}>What can we help with?</h2>
        </div>
        <div
          className={s.catWrap}
          ref={listRef}
          data-hovering={active !== null}
          onPointerLeave={() => setActive(null)}
        >
        <ul className={s.catList}>
          {CATEGORIES.map((c, i) => (
            <li key={c.id} style={{ "--i": i }}>
              <button
                type="button"
                className={s.catRow}
                data-active={active === i}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                onClick={() => router.push("/transition-page")}
              >
                <span className={s.catNum}>{String(i + 1).padStart(2, "0")}</span>
                <span className={s.catThumb}>
                  <Image src={c.src} alt="" fill sizes="64px" />
                </span>
                <span className={s.catName}>{c.name}</span>
                <span className={s.catTag}>{c.tag}</span>
                <span className={s.catArrow} aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </button>
            </li>
          ))}
        </ul>
          <div className={s.catPreview} ref={previewRef} aria-hidden="true">
            <div className={s.catPreviewInner}>
              {CATEGORIES.map((c, i) => (
                <div key={c.id} className={s.catPreviewImg} data-on={active === i}>
                  <Image src={c.src} alt="" fill sizes="240px" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
