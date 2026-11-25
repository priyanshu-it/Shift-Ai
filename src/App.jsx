import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Pricing from './components/Pricing'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [plan, setPlan] = useState('')
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Pricing onSelect={setPlan} />
        <Contact plan={plan} />
      </main>
      <Footer />
    </>
  )
}
