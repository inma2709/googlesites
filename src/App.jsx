import React, { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Navigation from './components/Navigation'
import ModuloGoogleSites from './modules/ModuloGoogleSites'
import ModuloFigma from './modules/ModuloFigma'
import Introduccion from './modules/Introduccion'
import Footer from './components/Footer'

function App() {
  const [currentModule, setCurrentModule] = useState('introduccion')

  const modules = {
    introduccion: Introduccion,
    googlesites: ModuloGoogleSites,
    figma: ModuloFigma
  }

  const CurrentModuleComponent = modules[currentModule]

  return (
    <div className="app">
      <Header />
      <div className="main-content">
        <Navigation 
          currentModule={currentModule} 
          setCurrentModule={setCurrentModule} 
        />
        <main className="content">
          <CurrentModuleComponent />
        </main>
      </div>
      <Footer />
    </div>
  )
}

export default App
