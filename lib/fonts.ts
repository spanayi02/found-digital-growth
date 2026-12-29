import localFont from "next/font/local";

// IBM Plex Sans, self-hosted (OFL, see app/fonts/OFL.txt). Greek and Latin ship as two files,
// each limited to its own characters, so both languages share one typeface.
const plexGreek = localFont({
  src: "../app/fonts/ibm-plex-sans-greek.woff2",
  weight: "100 700",
  variable: "--font-plex-greek",
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0370-0377, U+037A-037F, U+0384-038A, U+038C, U+038E-03A1, U+03A3-03FF" }],
});

const plexLatin = localFont({
  src: "../app/fonts/ibm-plex-sans-latin.woff2",
  weight: "100 700",
  variable: "--font-plex-latin",
});

export const fontVariables = `${plexGreek.variable} ${plexLatin.variable}`;
