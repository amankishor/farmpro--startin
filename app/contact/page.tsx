import type { Metadata } from "next";
import Contact from "../component/contact/contact";
import Footer from "../component/footer/footer";
import Header from "../component/header/header";

export const metadata: Metadata = {
  title: "Contact Us | FarmPro",
  description: "Get in touch with FarmPro about business enquiries and partnerships.",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <Contact />
      <Footer />
    </>
  );
}
