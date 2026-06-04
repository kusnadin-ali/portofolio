import "remixicon/fonts/remixicon.css";

import { Landing } from "@/components/landing";
import { About } from "@/components/About/about";
import { Experience } from "@/components/Experience/experience";
import { Skills } from "@/components/Skills/skills";
import { Contact } from "@/components/Contact/contact";

export default function Home() {
  return (
    <main>
      <Landing />
      <About />
      <Experience />
      <Skills />
      <Contact />
    </main>
  );
}
