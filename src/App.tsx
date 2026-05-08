import Atmosphere from "./components/Atmosphere";
import Cta from "./components/Cta";
import Features from "./components/Features";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import SignatureRamen from "./components/SignatureRamen";

export default function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-ink text-paper">
      <Navbar />
      <Hero />
      <SignatureRamen />
      <Atmosphere />
      <Features />
      <Cta />
      <Footer />
    </main>
  );
}
