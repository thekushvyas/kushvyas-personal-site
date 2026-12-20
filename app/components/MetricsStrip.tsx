"use client";

import { useRef } from "react";
import Link from "next/link";
import { NOW } from "../data";
import { useReveal } from "./useReveal";

export default function MetricsStrip() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);

  return (
    <section ref={ref} className="py-16 md:py-24">
      <div className="mx-auto w-full max-w-page px-5">
        <div data-item className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">01 — Now</p>
            <h2
              className="mt-4 font-semibold leading-[1.05] tracking-[-0.035em] text-ink"
              style={{ fontSize: "clamp(34px, 5vw, 56px)" }}
            >
              Currently<span className="serif font-normal text-gradient">.</span>
            </h2>
          </div>
          <Link href="/experience" className="text-[15px] text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
            View timeline ›
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          {/* dark feature tile: study */}
          <div
            data-item
            className="relative flex flex-col justify-between overflow-hidden rounded-[20px] bg-ink p-8 text-white md:col-span-2 md:row-span-2 md:p-10"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#2f55c8] opacity-40 blur-3xl"
            />
            <p className="relative text-[12px] font-medium uppercase tracking-[0.16em] text-white/50">{NOW.study.label}</p>
            <div className="relative mt-16 md:mt-24">
              <p className="font-semibold leading-[1.05] tracking-[-0.035em]" style={{ fontSize: "clamp(30px, 3.6vw, 46px)" }}>
                {NOW.study.title}
              </p>
              <p className="mt-3 max-w-md text-[16px] leading-[1.5] text-white/60">{NOW.study.detail}</p>
            </div>
          </div>

          <a
            data-item
            href={NOW.building.href}
            target="_blank"
            rel="noreferrer"
            className="group card card-hover flex flex-col p-7"
          >
            <p className="flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.16em] text-mute">
              <span className="live-dot" aria-hidden /> {NOW.building.label}
            </p>
            <p className="mt-4 text-[26px] font-semibold tracking-[-0.03em] text-ink">{NOW.building.title}</p>
            <p className="mt-2 flex-1 text-[15px] leading-[1.5] text-mute">{NOW.building.detail}</p>
            <span className="mt-4 text-[15px] text-apple group-hover:underline">questdropp.com ›</span>
          </a>

          <div data-item className="card flex flex-col p-7">
            <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-mute">{NOW.recent.label}</p>
            <p className="mt-4 text-[20px] font-semibold leading-[1.2] tracking-[-0.02em] text-ink">{NOW.recent.title}</p>
            <p className="mt-2 text-[15px] leading-[1.5] text-mute">{NOW.recent.detail}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
