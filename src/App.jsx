import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import News from "./components/News";
import FAQ from "./components/FAQ";
import PowerSection from "./components/PowerSection";
import MapSection from "./components/MapSection";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";
import "./assets/style.css";


export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <About />
        <News />
        <FAQ />
        <PowerSection />
        <MapSection />
        <Gallery />
      </main>
      <Footer />
    </div>
  );
}
