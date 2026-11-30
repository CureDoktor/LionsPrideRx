import Link from "next/link";
import React from "react";
import LegitScriptCertificate from "../LegitScriptCertificate";
import Script from "next/script";
import Image from "next/image";
import { archivo } from "../Home/fonts";
import styles from "./Footer.module.scss";

export default function Footer() {
  return (
    <>
      <Script src="https://www.hipaatraining.com/badge-script" />
      <footer className={`${styles.footer} ${archivo.variable}`}>
        <div className={styles.inner}>
          <div className={styles.top}>
            <div className={styles.brandCol}>
              <Image src="/img/logo.svg" width={256} height={44} alt="LionsPrideRX" className={styles.logo} />
              <p className={styles.tagline}>
                Simple. Affordable. Secure.
                <br />
                Men’s prescription medication, 100% online.
              </p>
              <div className={styles.contact}>
                <span className={styles.label}>Contact Us</span>
                <Link href="tel:1-888-802-9541" className={styles.phone}>
                  1-888-802-9541
                </Link>
              </div>
            </div>

            <nav className={styles.menu} aria-label="Our Site">
              <h5>Our Site</h5>
              <ul>
                <li><Link href="/">Home</Link></li>
                <li><Link href="/how-it-works">How it Works</Link></li>
                <li><Link href="/faq">FAQs</Link></li>
                <li><Link href="/contact">Contact</Link></li>
              </ul>
            </nav>

            <nav className={styles.menu} aria-label="About">
              <h5>About</h5>
              <ul>
                <li><Link href="/terms">Terms &amp; Conditions</Link></li>
                <li><Link href="/privacy-policy">Privacy Policy</Link></li>
                <li><Link href="/telehealth">Consent To Telehealth</Link></li>
              </ul>
            </nav>
          </div>

          <div className={styles.trust}>
            <div className={styles.cards} aria-label="Accepted payment methods">
              <Image src="/assets/amex.jpg" height={40} width={70} alt="American Express" />
              <Image src="/assets/discover.jpg" height={40} width={70} alt="Discover" />
              <Image src="/assets/mastercard.jpg" height={40} width={70} alt="Mastercard" />
              <Image src="/assets/visa.jpg" height={40} width={70} alt="Visa" />
            </div>
            <div className={styles.badges}>
              <LegitScriptCertificate />
              <div
                className="hipaa-badge"
                data-href="https://www.hipaatraining.com/badge"
                data-color="orig"
                data-type="5"
                data-width="200px"
                data-height="120px"
              >
                {" "}
              </div>
            </div>
          </div>

          <p className={styles.disclaimer}>
            To obtain ED treatments, one must undergo an online consultation
            with a healthcare provider and receive a prescription. The cost per
            dose is determined by the product and subscription plan selected.
            Lions Pride USA LLC is not affiliated with any manufacturers of the
            Prescription Medications mentioned, and the trademarks and logos
            belong to their respective owners. Lions Pride USA LLC does not
            provide advice, endorsements, or recommendations for any specific
            prescription drug, pharmacy, or other information. It is advised to
            seek medical advice before making any changes to medication or
            prescription. Lions Pride USA LLC is not an insurance provider or
            Medicaid/Medicare prescription drug plan. Users must pay the price
            presented during the checkout process.
          </p>

          <div className={styles.bottom}>
            <p>LionsPrideRx. © 2023. All Rights Reserved</p>
            <p className={styles.rx} aria-hidden="true">℞ Rx only</p>
          </div>
        </div>
      </footer>
    </>
  );
}
