import Header from "./component/header/header";
import Home from "./component/home/home";
import Footer from "./component/footer/footer";

export default function Page() {
  return (
    <div className="fp-site">
      <Header />
      <Home videoSrc="/videos/farmpro-agritech.mp4" />
      <Footer />
    </div>
  );
}
