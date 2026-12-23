import Hero from "../components/Hero";
import Below from "../components/Below";
import DemoModal from "../components/DemoModal";

export default function Page() {
  return (
    <>
      <div className="env" aria-hidden="true" />
      <Hero />
      <Below />
      <DemoModal />
    </>
  );
}
