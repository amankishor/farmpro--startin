import type { Metadata } from "next";
import About from "../component/about/about";
import Footer from "../component/footer/footer";
import Header from "../component/header/header";

export const metadata: Metadata = {
  title: "About FarmPro | Rooted in Trust",
  description: "Learn about FarmPro’s story, mission and approach to agrochemical partnerships in India.",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <About />
      <Footer />
    </>
  );
}
