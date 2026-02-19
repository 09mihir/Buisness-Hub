import React from 'react'
import { Routes, Route } from 'react-router-dom'
import PlaceholderPage from './pages/PlaceholderPage'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import LogoCloud from './components/LogoCloud'
import Process from './components/Process'
import Features from './components/Features'
import CTA from './components/CTA'
import Footer from './components/Footer'

const App = () => {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={
          <>
            <Navbar />
            <Hero />
            <LogoCloud />
            <Process />
            <Features />
            <CTA />
          </>
        } />
        <Route path="/about" element={<PlaceholderPage title="About Us" />} />
        <Route path="/careers" element={<PlaceholderPage title="Careers" />} />
        <Route path="/blog" element={<PlaceholderPage title="Blog" />} />
        <Route path="/pricing" element={<PlaceholderPage title="Pricing" />} />
        <Route path="/templates" element={<PlaceholderPage title="Templates" />} />
        <Route path="/tutorials" element={<PlaceholderPage title="Tutorials" />} />
        <Route path="/free-resources" element={<PlaceholderPage title="Free Resources" />} />
        <Route path="/contract-templates" element={<PlaceholderPage title="Contract Templates" />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App