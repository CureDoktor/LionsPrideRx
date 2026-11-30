import Link from "next/link";
import { useId, useState } from "react";
import s from "./Home.module.scss";
import { useInView } from "./hooks";

// Answers are taken from the copy already on the /faq page and in the
// site disclaimer (the old homepage block showed placeholder text).
const QUESTIONS = [
  {
    q: "What is LionsPrideRx?",
    a: "LionsPrideRx is an online portal that connects you to US-licensed physicians and partner online pharmacies in the US to legally purchase FDA-approved treatments, shipped discreetly to your home.",
  },
  {
    q: "How does LionsPrideRx work?",
    a: "Select your treatment and complete a short online health evaluation. A US-licensed physician reviews it and, where appropriate, issues a valid e-Prescription. Through our partner pharmacies you can replenish your medication automatically every month, shipped a week in advance.",
  },
  {
    q: "Who are the providers at LionsPrideRx?",
    a: "LionsPrideRx acts as a bridge between customers and US-licensed physicians, who evaluate your health and provide valid e-Prescriptions. Medication is dispensed by US-based partner pharmacies.",
  },
  {
    q: "Does LionsPrideRx require insurance?",
    a: "No. Lions Pride USA LLC is not an insurance provider or Medicaid/Medicare prescription drug plan. You pay the price presented during the checkout process.",
  },
  {
    q: "What states is LionsPrideRx available in?",
    a: "Telehealth services are regulated by individual state laws, so availability depends on where you are located. See the full list of states on our FAQs page.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);
  const [ref, inView] = useInView();
  const uid = useId();
  return (
    <section className={s.faq} ref={ref} data-visible={inView}>
      <div className={s.container}>
        <div className={s.faqGrid}>
          <div className={s.faqHead}>
            <p className={s.eyebrow}>07 — Questions</p>
            <h2 className={s.h2}>
              Frequently asked questions
              <br />
              <em>Get instant answers</em>
            </h2>
            <Link href="/faq" className={s.textLink}>
              See all FAQs
            </Link>
          </div>
          <div className={s.faqList}>
            {QUESTIONS.map((item, i) => {
              const isOpen = open === i;
              const id = `${uid}-${i}`;
              return (
                <div key={item.q} className={s.faqItem} data-open={isOpen} style={{ "--i": i }}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={id}
                      onClick={() => setOpen(isOpen ? -1 : i)}
                    >
                      <span className={s.faqNum}>{String(i + 1).padStart(2, "0")}</span>
                      <span className={s.faqQ}>{item.q}</span>
                      <span className={s.faqIcon} aria-hidden="true" />
                    </button>
                  </h3>
                  <div className={s.faqPanel} id={id} role="region" aria-hidden={!isOpen}>
                    <div>
                      <p>{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
