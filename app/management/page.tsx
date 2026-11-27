import type { Metadata } from "next";
import Header from "../component/header/header";
import Footer from "../component/footer/footer";
import Management from "../component/management/management";

export const metadata: Metadata = {
  title: "Management | FarmPro",
  description: "Meet the leadership behind FarmPro Agritech.",
};

export default function ManagementPage() {
  return (
    <>
      <Header />
      <Management />
      <Footer />
    </>
  );
}
