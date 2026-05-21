/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import LoadingScreen from "@/src/components/LoadingScreen";
import Navbar from "@/src/components/Navbar";
import Hero from "@/src/components/Hero";
import About from "@/src/components/About";
import Infrastructure from "@/src/components/Infrastructure";
import Products from "@/src/components/Products";
import WhyChoose from "@/src/components/WhyChoose";
import Industries from "@/src/components/Industries";
import MissionVision from "@/src/components/MissionVision";
import Contact from "@/src/components/Contact";
import Footer from "@/src/components/Footer";

export default function App() {
  return (
    <main className="relative selection:bg-accent-dye selection:text-white">
      <LoadingScreen />
      <Navbar />
      <Hero />
      <About />
      <Infrastructure />
      <Products />
      <WhyChoose />
      <Industries />
      <MissionVision />
      <Contact />
      <Footer />
    </main>
  );
}

