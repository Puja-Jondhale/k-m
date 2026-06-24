import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Admission from './components/Admission'
import AboutUs from './components/AboutUs'
import Advantage from './components/Advantage'
import AwardsAndRecognitions from "./components/AwardsAndRecognitions";
import Gallery from './components/Gallery'
import WhyChoose from './components/WhyChoose'
import Programmes from './components/Programmes'
import DayCare from './components/DayCare'
import FAQs from './components/FAQs'
import Footer from './components/Footer'
import './App.css'

function App() {

    return (
        <>
            <Header />
            <Hero />
            <Admission />
            <AboutUs />
            <Advantage />
            <AwardsAndRecognitions />
            <Gallery />
            <WhyChoose />
            <Programmes />
            <DayCare />
            <FAQs />
            <Footer />
        </>
    )
}

export default App
