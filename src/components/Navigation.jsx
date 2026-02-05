import React from 'react'
import './Navigation.css'

const Navigation = ({ currentModule, setCurrentModule }) => {
  const modules = [
    {
      id: 'introduccion',
      title: 'Introducción',
      icon: '🎯',
      description: 'Conceptos básicos y objetivos'
    },
    {
      id: 'googlesites',
      title: 'Google Sites',
      icon: '🌐',
      description: 'Crear sitios web sin código'
    },
    {
      id: 'figma',
      title: 'Figma',
      icon: '🎨',
      description: 'Diseño y prototipado web'
    }
  ]

  return (
    <nav className="course-navigation">
      <div className="nav-header">
        <h3>📚 Módulos del Curso</h3>
      </div>
      <ul className="nav-list">
        {modules.map(module => (
          <li key={module.id} className="nav-item">
            <button
              className={`nav-button ${currentModule === module.id ? 'active' : ''}`}
              onClick={() => setCurrentModule(module.id)}
            >
              <div className="nav-icon">{module.icon}</div>
              <div className="nav-content">
                <h4>{module.title}</h4>
                <p>{module.description}</p>
              </div>
            </button>
          </li>
        ))}
      </ul>
      
      <div className="nav-footer">
        <div className="progress-indicator">
          <h4>📊 Tu Progreso</h4>
          <div className="progress-bar">
            <div className="progress-fill" style={{width: '33%'}}></div>
          </div>
          <span className="progress-text">1 de 3 módulos</span>
        </div>
      </div>
    </nav>
  )
}

export default Navigation