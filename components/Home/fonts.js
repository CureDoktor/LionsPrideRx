import { Archivo, IBM_Plex_Mono } from "next/font/google";

// Display + body: Archivo (variable width axis gives us the condensed
// "pharmacy label" headlines). Mono: IBM Plex Mono for label metadata.
export const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-archivo",
});

export const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-plex-mono",
});
