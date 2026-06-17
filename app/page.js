import dynamic from "next/dynamic";
import Section1Hook from "./components/Section1Hook";
import Section2NameDrop from "./components/Section2NameDrop";

// Dynamic imports for non-critical and canvas-based sections
const FloatingBubblesBackground = dynamic(
  () => import("./components/FloatingBubblesBackground"),
  { ssr: false }
);
const Section25ConfettiTunnel = dynamic(
  () => import("./components/Section25ConfettiTunnel"),
  { ssr: false }
);
const Section3Details = dynamic(
  () => import("./components/Section3Details"),
  { ssr: false }
);
const Section4Burst = dynamic(
  () => import("./components/Section4Burst"),
  { ssr: false }
);
const Section5SendOff = dynamic(
  () => import("./components/Section5SendOff"),
  { ssr: false }
);

export default function Home() {
  return (
    <main className="relative w-full overflow-x-hidden">
      <FloatingBubblesBackground />
      <Section1Hook />
      <Section2NameDrop />
      <Section25ConfettiTunnel />
      <Section3Details />
      <Section4Burst />
      <Section5SendOff />
    </main>
  );
}
