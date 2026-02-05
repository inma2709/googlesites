import React from 'react'
import './Header.css'

const Header = () => {
  return (
    <header className="course-header">
      <div className="header-content">
        <h1 className="course-title">
          <span className="highlight">Curso Completo:</span>
          <br />
          Google Sites + Figma
        </h1>
        <p className="course-subtitle">
          De la idea al diseño web profesional - Tu primer paso hacia el desarrollo frontend
        </p>
        <div className="course-badges">
          <span className="badge google">Google Sites</span>
          <span className="badge figma">Figma</span>
          <span className="badge frontend">Frontend</span>
        </div>
      </div>
    </header>
  )
}

export default Header