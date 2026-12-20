"use client";

import { useRef } from "react";
import Link from "next/link";
import { PROJECTS } from "../data";
import { useReveal } from "./useReveal";

export default function FeaturedWork() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);
  const featured = PROJECTS.filter((p) => p.featured);

  return (
    <section ref={ref} className="py-16 md:py-24">
      <div className="mx-auto w-full max-w-page px-5">
        <div data-item className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">02 — Selected work</p>
            <h2
              className="mt-4 font-semibold leading-[1.05] tracking-[-0.035em] text-ink"
              style={{ fontSize: "clamp(34px, 5vw, 56px)" }}
            >
              Real data, <span className="serif font-normal text-gradient">real answers.</span>
            </h2>
          </div>
          <Link href="/projects" className="text-[15px] text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
            All {PROJECTS.length} projects ›
          </Link>
        </div>

        <ul className="mt-10 flex flex-col gap-4 md:gap-5">
          {featured.map((p, i) => {
            
            return (
              <li key={p.title} data-item>
                <article className="card card-hover grid grid-cols-1 gap-6 p-7 md:grid-cols-[1fr_300px] md:gap-10 md:p-10">
                  <div>
                    <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-mute">
                      <span className="mr-2 text-apple">{String(i + 1).padStart(2, "0")}</span>
                      {p.category} · {p.tags.join(" · ")}
                    </p>
                    <h3 className="mt-3 text-[24px] font-semibold leading-[1.15] tracking-[-0.025em] text-ink md:text-[30px]">
                      {p.title}
                    </h3>
                    <p className="mt-3 line-clamp-4 text-[15px] leading-[1.6] text-mute md:text-[16px]">{p.blurb}</p>
                    <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-apple">
                      {p.live && (
                        <a href={p.live} target="_blank" rel="noreferrer" className="hover:underline">
                          Visit the live site ›
                        </a>
                      )}
                      {p.demo && (
                        <a href={p.demo} target="_blank" rel="noreferrer" className="hover:underline">
                          Open live dashboard ›
                        </a>
                      )}
                      {p.href && (
                        <a href={p.href} target="_blank" rel="noreferrer" className="hover:underline">
                          View on GitHub ›
                        </a>
                      )}
                      
                    </div>
                  </div>
                  {p.metrics && (
                    <dl className="grid grid-cols-3 gap-3 border-t border-black/[0.07] pt-5 md:grid-cols-1 md:gap-5 md:border-l md:border-t-0 md:pl-10 md:pt-0">
                      {p.metrics.map((m) => (
                        <div key={m.label}>
                          <dt className="sr-only">{m.label}</dt>
                          <dd className="text-[26px] font-semibold leading-none tracking-[-0.04em] text-ink md:text-[34px]">
                            {m.value}
                          </dd>
                          <dd className="mt-1.5 text-[12px] leading-[1.35] text-mute md:text-[13px]">{m.label}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
