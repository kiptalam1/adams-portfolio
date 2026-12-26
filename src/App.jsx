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
      <a
        href="#main-content"
        className="sr-only rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        Skip to main content
      </a>
      <Header />
      <main
        id="main-content"
        tabIndex="-1"
        className="mx-auto max-w-6xl space-y-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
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
