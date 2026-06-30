import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Hero from "./components/Hero";
import Admission from "./components/Admission";
import AboutUs from "./components/AboutUs";
import Advantage from "./components/Advantage";
import AwardsSection from "./components/AwardsSection";
import Gallery from "./components/Gallery";
import WhyChoose from "./components/WhyChoose";
import Programmes from "./components/Programmes";
import DayCare from "./components/DayCare";
import FAQs from "./components/FAQs";

import Pentemind from "./components/Pentemind";
import Legacy from "./components/Legacy";

import "./AppMain.css";

function Home() {
  return (
    <>
      <Hero />
      <Admission />
      <AboutUs />
      <Advantage />
      <AwardsSection />
      <Gallery />
      <WhyChoose />
      <Programmes />
      <DayCare />
      <FAQs />
    </>
  );
}

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/legacy" element={<Legacy />} />
        <Route path="/pentemind" element={<Pentemind />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;