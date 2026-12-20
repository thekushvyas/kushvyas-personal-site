"use client";

import { useMemo, useState } from "react";
import { PROJECTS } from "../data";

type Project = (typeof PROJECTS)[number];

function Links({ p }: { p: Project }) {
  return (
    <span className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-apple">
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
    </span>
  );
}

export default function ProjectGrid() {
  const categories = useMemo(() => {
    const seen: string[] = [];
    PROJECTS.forEach((p) => !seen.includes(p.category) && seen.push(p.category));
    return ["All", ...seen];
  }, []);
  const [active, setActive] = useState("All");
  const featured = PROJECTS.filter((p) => p.featured);
  const rest = PROJECTS.filter((p) => !p.featured && (active === "All" || p.category === active));

  return (
    <>
      <p data-item className="eyebrow">Flagship projects</p>
      <ul className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-5">
        {featured.map((p) => (
          <li key={p.title} data-item>
            <article className="card card-hover flex h-full flex-col p-7 md:p-8">
              <p className="text-[11px] font-medium uppercase leading-[1.6] tracking-[0.12em] text-mute">
                <span className="mr-2 rounded-full bg-ink px-2.5 py-1 text-white">Flagship</span>
                {p.category}
              </p>
              <h2 className="mt-4 text-[22px] font-semibold leading-[1.18] tracking-[-0.025em] text-ink md:text-[24px]">
                {p.title}
              </h2>
              {p.metrics && (
                <dl className="mt-5 grid grid-cols-3 gap-3 border-y border-black/[0.07] py-4">
                  {p.metrics.map((m) => (
                    <div key={m.label}>
                      <dt className="sr-only">{m.label}</dt>
                      <dd className="text-[22px] font-semibold leading-none tracking-[-0.04em] text-ink">{m.value}</dd>
                      <dd className="mt-1 text-[11.5px] leading-[1.3] text-mute">{m.label}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <p className="mt-4 flex-1 text-[15px] leading-[1.6] text-mute">{p.blurb}</p>
              <p className="mt-4 text-[12px] uppercase tracking-[0.1em] text-mute/80">{p.tags.join(" · ")}</p>
              <Links p={p} />
            </article>
          </li>
        ))}
      </ul>

      <div data-item className="mt-16 flex flex-col gap-5 md:mt-20 md:flex-row md:items-center md:justify-between">
        <p className="eyebrow">More projects</p>
        <div role="group" aria-label="Filter projects" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setActive(c)}
              aria-pressed={active === c}
              className={[
                "whitespace-nowrap rounded-full border px-4 py-1.5 text-[13px] transition-colors",
                active === c
                  ? "border-ink bg-ink text-white"
                  : "border-black/[0.1] bg-white/70 text-ink/75 hover:border-black/25 hover:text-ink",
              ].join(" ")}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {rest.map((p) => (
          <li key={p.title}>
            <article className="card card-hover flex h-full flex-col p-6 md:p-7">
              <p className="text-[11px] font-medium uppercase leading-[1.6] tracking-[0.12em] text-mute">
                {p.category} · {p.tags.join(" · ")}
              </p>
              <h3 className="mt-3 text-[20px] font-semibold leading-[1.2] tracking-[-0.02em] text-ink md:text-[21px]">
                {p.title}
              </h3>
              <p className="mt-3 flex-1 text-[15px] leading-[1.55] text-mute">{p.blurb}</p>
              <Links p={p} />
            </article>
          </li>
        ))}
        {rest.length === 0 && (
          <li className="text-[15px] text-mute">The flagship projects above cover this area.</li>
        )}
      </ul>
    </>
  );
}
