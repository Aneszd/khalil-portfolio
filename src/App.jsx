import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WhyChooseMe from './components/WhyChooseMe'
import Gallery from './components/Gallery'
import WhatIsIncluded from './components/WhatIsIncluded'
import Pricing from './components/Pricing'
import HowItWorks from './components/HowItWorks'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="relative min-h-screen" style={{ background: '#020614' }}>

      {/* Global fixed grid texture — stretches the full scroll height */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          opacity: 0.022,
        }}
      />

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <WhyChooseMe />
        <Gallery />
        <WhatIsIncluded />
        <Pricing />
        <HowItWorks />
      </main>

      <Footer />
    </div>
  )
}
