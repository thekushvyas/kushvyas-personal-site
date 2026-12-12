import Section from "../components/Section";
import { PROJECTS } from "../data";

export const metadata = { title: "Projects — Kush Vyas" };

export default function ProjectsPage() {
  return (
    <Section
      label="Projects"
      title="Built to answer real questions"
      intro="Marketing, car buying, supply chains, sports, valuation and cities — explored with SQL, Python, data, and a lot of curiosity."
    >
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
        {PROJECTS.map((p, i) => {
          const featured = i < 3;
          const Tag = p.href && !p.demo ? "a" : "div";
          return (
            <li key={p.title} data-item className={featured ? "md:col-span-2" : ""}>
              <Tag
                {...(p.href && !p.demo ? { href: p.href, target: "_blank", rel: "noreferrer" } : {})}
                className="group flex h-full flex-col card p-8 transition-all duration-500 hover:-translate-y-0.5 hover:border-black/20 md:p-10"
              >
                <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-mute">
                  {featured && <span className="mr-3 rounded-full bg-ink px-2.5 py-1 text-white">Flagship</span>}
                  {p.tags.join(" · ")}
                </p>
                <h2
                  className={[
                    "mt-3 font-medium leading-[1.1] tracking-[-0.025em] text-ink",
                    featured ? "text-[32px] md:text-[48px]" : "text-[26px] md:text-[32px]",
                  ].join(" ")}
                >
                  {p.title}
                </h2>
                <p
                  className={[
                    "mt-4 flex-1 leading-[1.5] text-mute",
                    featured ? "max-w-3xl text-[19px] md:text-[21px]" : "text-[17px]",
                  ].join(" ")}
                >
                  {p.blurb}
                </p>
                {p.live && (
                  <a href={p.live} target="_blank" rel="noreferrer" className="mt-6 text-[17px] text-apple hover:underline">
                    Visit the live site ›
                  </a>
                )}
                {p.href && !p.demo && (
                  <span className="mt-6 text-[17px] text-apple group-hover:underline">
                    View on GitHub ›
                  </span>
                )}
                {p.href && p.demo && (
                  <span className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-[17px] text-apple">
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
