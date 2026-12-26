import About from "./components/About";
import Contacts from "./components/Contacts";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Technologies from "./components/Technologies";

export default function App() {
  return (
    <div className="min-h-screen w-full bg-bg px-5 py-0 font-urbanist text-base text-text sm:px-8 lg:px-10">
      <Header />
      <main className="mx-auto max-w-6xl space-y-4">
        <Hero />
        <About />
        <Technologies />
        <Projects />
        <Contacts />
      </main>
      <Footer />
    </div>
  );
}
