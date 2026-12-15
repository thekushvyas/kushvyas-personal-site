import Section from "../components/Section";
import { PROJECTS } from "../data";

export const metadata = { title: "Projects — Kush Vyas" };

export default function ProjectsPage() {
  return (
    <Section
      wide
      label="Projects"
      title="Built to answer real questions"
      intro="Marketing, car buying, supply chains, sports, valuation and cities — explored with SQL, Python, data, and a lot of curiosity."
    >
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {PROJECTS.map((p, i) => {
          const featured = i < 3;
          const Tag = p.href && !p.demo ? "a" : "div";
          return (
            <li key={p.title} data-item>
              <Tag
                {...(p.href && !p.demo ? { href: p.href, target: "_blank", rel: "noreferrer" } : {})}
                className={["group flex h-full flex-col card p-6 transition-all duration-500 hover:-translate-y-0.5 hover:border-black/20 md:p-7", featured ? "ring-1 ring-ink/15" : ""].join(" ")}
              >
                <p className="text-[11px] font-medium uppercase leading-[1.6] tracking-[0.12em] text-mute">
                  {featured && <span className="mr-3 rounded-full bg-ink px-2.5 py-1 text-white">Flagship</span>}
                  {p.tags.join(" · ")}
                </p>
                <h2
                  className={[
                    "mt-3 font-medium leading-[1.15] tracking-[-0.02em] text-ink",
                    "text-[22px] md:text-[24px]",
                  ].join(" ")}
                >
                  {p.title}
                </h2>
                <p
                  className={[
                    "mt-3 flex-1 text-[15px] leading-[1.55] text-mute",
                  ].join(" ")}
                >
                  {p.blurb}
                </p>
                {p.live && (
                  <a href={p.live} target="_blank" rel="noreferrer" className="mt-5 text-[15px] text-apple hover:underline">
                    Visit the live site ›
                  </a>
                )}
                {p.href && !p.demo && (
                  <span className="mt-5 text-[15px] text-apple group-hover:underline">
                    View on GitHub ›
                  </span>
                )}
                {p.href && p.demo && (
                  <span className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-apple">
                    <a href={p.demo} target="_blank" rel="noreferrer" className="hover:underline">
                      Open live dashboard ›
                    </a>
                    <a href={p.href} target="_blank" rel="noreferrer" className="hover:underline">
                      View on GitHub ›
                    </a>
                  </span>
                )}
              </Tag>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
