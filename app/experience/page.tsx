import Section from "../components/Section";
import { EXPERIENCE } from "../data";

export const metadata = { title: "Experience — Kush Vyas" };

export default function ExperiencePage() {
  return (
    <Section
      label="Experience"
      title="Where I’ve made an impact"
      intro="Analytics, marketing and community building — from automating outreach pipelines to founding a 200-student data community."
    >
      <ol className="relative flex flex-col gap-4 md:gap-5 md:pl-10">
        <span aria-hidden className="absolute bottom-6 left-[11px] top-6 hidden w-px bg-black/[0.1] md:block" />
        {EXPERIENCE.map((e) => {
          const current = e.period.includes("Present");
          return (
            <li key={e.role + e.org + e.period} data-item className="relative">
              <span
                aria-hidden
                className={[
                  "absolute -left-10 top-9 hidden h-[23px] w-[23px] place-items-center rounded-full border bg-[#f8f7f4] md:grid",
                  current ? "border-[#1f9d55]/40" : "border-black/[0.12]",
                ].join(" ")}
              >
                <span className={["h-2 w-2 rounded-full", current ? "bg-[#1f9d55]" : "bg-ink/35"].join(" ")} />
              </span>
              <article className="card grid grid-cols-1 gap-3 p-7 md:grid-cols-[180px_1fr] md:gap-10 md:p-9">
                <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-mute md:pt-2">{e.period}</p>
                <div>
                  <h2 className="text-[22px] font-semibold leading-tight tracking-[-0.025em] text-ink md:text-[26px]">
                    {e.role}
                  </h2>
                  <p className="mt-1 text-[16px] text-mute">{e.org}</p>
                  {e.bullets.length > 0 && (
                    <ul className="mt-5 flex flex-col gap-2.5 text-[16px] leading-[1.55] text-ink/80">
                      {e.bullets.map((b) => (
                        <li key={b} className="grid grid-cols-[16px_1fr] gap-2">
                          <span aria-hidden className="mt-[10px] h-1.5 w-1.5 rounded-full bg-apple/50" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
