import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { PageTransition } from "@/components/shared/page-transition";
import { Hero } from "@/components/sections/hero";
import { Scrollytelling } from "@/components/sections/scrollytelling";
import { Stats } from "@/components/sections/stats";
import { Services } from "@/components/sections/services";
import { About } from "@/components/sections/about";
import { Process } from "@/components/sections/process";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <PageTransition>
          <Hero />
          <Scrollytelling />
          <Stats />
          <Services />
          <About />
          <Process />
          <Contact />
        </PageTransition>
      </main>
      <Footer />
    </>
  );
}
