import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { SpaceBackground } from "@/components/space/SpaceBackground";
import { PointerFX } from "@/components/FX";
import { ProjectSheetProvider } from "@/components/ProjectSheet";
import { RevealObserver } from "@/components/RevealObserver";
import { Contact, Footer, Path, Profile, Skills, Work } from "@/components/Sections";
import { getShots } from "@/lib/shots";

export default function Home() {
  const shots = getShots();
  return (
    <ProjectSheetProvider shots={shots}>
      <a className="skip" href="#main">Aller au contenu</a>
      <SpaceBackground />
      <Nav />
      <main id="main">
        <Hero />
        <Profile />
        <Work />
        <Skills />
        <Path />
        <Contact />
      </main>
      <Footer />
      <RevealObserver />
      <PointerFX />
    </ProjectSheetProvider>
  );
}
