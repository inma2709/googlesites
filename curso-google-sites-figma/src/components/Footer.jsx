import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="course-footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>🎓 Sobre este curso</h4>
          <p>Aprende a crear sitios web desde cero con Google Sites y diseña interfaces profesionales con Figma.</p>
        </div>
        
        <div className="footer-section">
          <h4>🚀 Tu ruta de aprendizaje</h4>
          <div className="learning-path">
            <span className="step">Google Sites</span>
            <span className="arrow">→</span>
            <span className="step">Figma</span>
            <span className="arrow">→</span>
            <span className="step">WordPress</span>
          </div>
        </div>
        
        <div className="footer-section">
          <h4>📞 Soporte</h4>
          <p>¿Tienes dudas? Este curso te guía paso a paso hacia el desarrollo web profesional.</p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2026 Curso Google Sites + Figma | Tu primer paso hacia el desarrollo frontend</p>
      </div>
    </footer>
  )
}

export default Footer