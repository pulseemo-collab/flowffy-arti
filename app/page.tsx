import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Collection from "./components/Collection";
import CustomOrder from "./components/CustomOrder";
import About from "./components/About";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Collection />
      <CustomOrder />
      <About />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
