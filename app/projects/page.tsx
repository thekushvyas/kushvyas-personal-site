import Section from "../components/Section";
import ProjectGrid from "../components/ProjectGrid";

export const metadata = { title: "Projects — Kush Vyas" };

export default function ProjectsPage() {
  return (
    <Section
      wide
      label="Projects"
      title="Built to answer real questions"
      intro="Attribution, experimentation, process and SLA analysis, a live car-buying product, and more — built with SQL, Python and real data."
    >
      <ProjectGrid />
    </Section>
  );
}
