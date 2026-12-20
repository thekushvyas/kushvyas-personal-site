import HomeHero from "./components/HomeHero";
import MetricsStrip from "./components/MetricsStrip";
import FeaturedWork from "./components/FeaturedWork";
import AboutBody from "./components/AboutBody";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <MetricsStrip />
      <FeaturedWork />
      <AboutBody />
    </>
  );
}
