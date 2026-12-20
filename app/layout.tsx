import type { Metadata } from "next";
import Link from "next/link";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { PROFILE, NAV } from "./data";
import Nav from "./components/Nav";
import SmoothScroll from "./components/SmoothScroll";
import BostonBackdrop from "./components/BostonBackdrop";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kush Vyas — Marketing, Data & Business Analyst",
  description:
    "Kush Vyas — marketing, data and business analyst. M.S. in Business Analytics at Boston University (Jan 2027). SQL (BigQuery), Python, Power BI, Tableau, experimentation and attribution. Builder of QuestDropp.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${instrument.variable}`}>
      <body className="font-sans antialiased">
        <SmoothScroll />
        <BostonBackdrop />

        {/* Apple-style frosted global nav */}
        <header className="sticky top-0 z-50 border-b border-black/[0.06] bg-[#f8f7f4]/75 backdrop-blur-xl backdrop-saturate-150">
          <div className="mx-auto flex h-14 w-full max-w-page items-center justify-between gap-6 px-5">
            <Link
              href="/"
              className="flex shrink-0 items-center gap-2.5 text-[15px] font-semibold tracking-tight text-ink"
            >
              <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-[11px] font-semibold tracking-normal text-white">
                KV
              </span>
              <span className="hidden sm:inline">Kush Vyas</span>
            </Link>
            <Nav />
          </div>
        </header>

        <main className="relative z-[1]">{children}</main>

        <footer className="relative z-[1] border-t border-black/[0.06] bg-[#f8f7f4]/90">
          <div className="mx-auto w-full max-w-page px-5 py-8 text-[12px] leading-5 text-mute">
            <nav className="flex flex-wrap gap-x-6 gap-y-2 border-b border-hairline pb-4">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href} className="hover:text-ink hover:underline">
                  {n.label}
                </Link>
              ))}
              <a href={`mailto:${PROFILE.email}`} className="hover:text-ink hover:underline">
                Email
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hover:text-ink hover:underline">
                LinkedIn
              </a>
              <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hover:text-ink hover:underline">
                GitHub
              </a>
            </nav>
            <div className="flex flex-col justify-between gap-2 pt-4 md:flex-row">
              <span>
                Copyright © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
              </span>
              <span className="tracking-wide">42.3601° N, 71.0589° W — Boston</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
