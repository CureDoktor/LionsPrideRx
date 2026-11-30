import Head from "next/head";
import s from "./Home.module.scss";
import { archivo, plexMono } from "./fonts";
import Hero from "./Hero";
import Ticker from "./Ticker";
import Categories from "./Categories";
import Treatments from "./Treatments";
import Plans from "./Plans";
import Prescription from "./Prescription";
import HowItWorks from "./HowItWorks";
import Popular from "./Popular";
import FAQ from "./FAQ";
import FinalCta from "./FinalCta";

export default function Home() {
  return (
    <div className={`${s.home} ${archivo.variable} ${plexMono.variable}`}>
      <Head>
        <meta
          name="description"
          content="Lion’s Pride Rx is the #1 online portal for men’s prescription medication needs. US-licensed physicians, US-based pharmacy, FDA-approved medication."
        />
        <meta name="theme-color" content="#121110" />
      </Head>
      <Hero />
      <Ticker />
      <Categories />
      <Treatments />
      <Plans />
      <Prescription />
      <HowItWorks />
      <Popular />
      <FAQ />
      <FinalCta />
    </div>
  );
}
