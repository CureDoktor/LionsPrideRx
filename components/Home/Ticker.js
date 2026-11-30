import s from "./Home.module.scss";

const ITEMS = [
  "US-licensed Physicians",
  "US-based Pharmacy",
  "FDA-Approved Medication",
  "FREE online consultation",
  "Discreet shipping",
  "Monthly refills",
  "Rx-only tablet",
];

export default function Ticker() {
  const row = (hidden) => (
    <ul className={s.tickerRow} aria-hidden={hidden || undefined}>
      {ITEMS.map((t) => (
        <li key={t}>
          <span className={s.tickerRx} aria-hidden="true">℞</span>
          {t}
        </li>
      ))}
    </ul>
  );
  return (
    <div className={s.ticker} role="region" aria-label="Why Lion’s Pride Rx">
      <div className={s.tickerTrack}>
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
