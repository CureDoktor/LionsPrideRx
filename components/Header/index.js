import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Offcanvas from "react-bootstrap/Offcanvas";
import { useRouter } from "next/router";
import { archivo } from "../Home/fonts";
import styles from "./Header.module.scss";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/how-it-works", label: "How it Works" },
  { href: "/faq", label: "FAQs" },
];

export default function Header(props) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastY = useRef(0);

  // Hide on scroll down, reveal on scroll up. Transform only.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const delta = y - lastY.current;
      setScrolled(y > 8);
      if (Math.abs(delta) > 6) {
        setHidden(delta > 0 && y > 160);
        lastY.current = y;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const close = () => setOpen(false);
    router.events.on("routeChangeStart", close);
    return () => router.events.off("routeChangeStart", close);
  }, [router.events]);

  const sentToLogin = () => {
    setOpen(false);
    props.logout();
  };

  const isActive = (href) =>
    href === "/" ? router.pathname === "/" : router.pathname.startsWith(href);

  const authItems = (variant) =>
    props.header ? (
      <>
        <Link href="/profile" className={styles[`${variant}Link`]} data-active={isActive("/profile")}>
          Account
        </Link>
        <button type="button" className={styles.loginBtn} onClick={sentToLogin}>
          LOGOUT
        </button>
      </>
    ) : (
      <Link href="/login" className={styles.loginBtn}>
        LOGIN
      </Link>
    );

  return (
    <header
      className={`${styles.header} ${archivo.variable}`}
      data-hidden={hidden && !open}
      data-scrolled={scrolled}
    >
      <div className={styles.inner}>
        <Link href="/" className={styles.brand} aria-label="LionsPrideRX home">
          <Image src="/img/logo.svg" width={196} height={33} alt="LionsPrideRX" priority />
        </Link>

        <nav className={styles.desktopNav} aria-label="Main">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={styles.navLink} data-active={isActive(l.href)}>
              {l.label}
            </Link>
          ))}
          {authItems("nav")}
        </nav>

        <button
          type="button"
          className={styles.toggle}
          aria-controls="lpr-mobile-nav"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
          data-open={open}
        >
          <span />
          <span />
        </button>
      </div>

      <Offcanvas
        id="lpr-mobile-nav"
        show={open}
        onHide={() => setOpen(false)}
        placement="end"
        className={`${styles.drawer} ${archivo.variable}`}
        backdropClassName={styles.backdrop}
      >
        <Offcanvas.Header closeButton closeVariant="white" className={styles.drawerHead}>
          <Offcanvas.Title as="span" className={styles.drawerTitle}>
            ℞ Menu
          </Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body className={styles.drawerBody}>
          <nav aria-label="Mobile">
            {LINKS.map((l, i) => (
              <Link
                key={l.href}
                href={l.href}
                className={styles.drawerLink}
                data-active={isActive(l.href)}
                style={{ "--i": i }}
              >
                <span>{String(i + 1).padStart(2, "0")}</span>
                {l.label}
              </Link>
            ))}
          </nav>
          <div className={styles.drawerAuth}>{authItems("drawer")}</div>
          <a href="tel:1-888-802-9541" className={styles.drawerPhone}>
            1-888-802-9541
          </a>
        </Offcanvas.Body>
      </Offcanvas>
    </header>
  );
}
