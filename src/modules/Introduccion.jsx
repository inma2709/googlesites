import React from 'react'
import './Introduccion.css'

const Introduccion = () => {
  return (
    <div className="module-content">
      <div className="module-header">
        <h1>🎯 Introducción: Tu Viaje hacia el Desarrollo Web</h1>
        <p className="module-description">
          Bienvenido a tu primer paso en el mundo del desarrollo web. Este curso te llevará desde crear tu primera página web hasta diseñar interfaces profesionales.
        </p>
      </div>

      <div className="content-sections">
        
        {/* Sección: ¿Qué vas a aprender? */}
        <details className="content-section" open>
          <summary>
            <h2>🎓 ¿Qué vas a aprender en este curso?</h2>
          </summary>
          <div className="section-content">
            <div className="learning-objectives">
              <div className="objective-card">
                <div className="objective-icon">🌐</div>
                <h3>Google Sites Mastery</h3>
                <ul>
                  <li>Crear sitios web sin programar</li>
                  <li>Entender la estructura web básica</li>
                  <li>Diseñar páginas atractivas y funcionales</li>
                  <li>Optimizar para diferentes dispositivos</li>
                </ul>
              </div>
              
              <div className="objective-card">
                <div className="objective-icon">🎨</div>
                <h3>Figma para Web Design</h3>
                <ul>
                  <li>Crear wireframes y mockups profesionales</li>
                  <li>Diseñar sistemas de componentes</li>
                  <li>Prototipar interacciones web</li>
                  <li>Preparar assets para desarrollo</li>
                </ul>
              </div>
            </div>
          </div>
        </details>

        {/* Sección: Ruta de Aprendizaje */}
        <details className="content-section">
          <summary>
            <h2>🗺️ Tu Ruta de Aprendizaje</h2>
          </summary>
          <div className="section-content">
            <div className="learning-path-detailed">
              <div className="path-step">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h3>🌱 Fundamentos Web</h3>
                  <p>Comprende qué es un sitio web, sus componentes básicos y cómo funcionan las páginas en internet.</p>
                  <div className="step-topics">
                    <span className="topic">HTML básico</span>
                    <span className="topic">Estructura web</span>
                    <span className="topic">Navegación</span>
                  </div>
                </div>
              </div>
              
              <div className="path-arrow">↓</div>
              
              <div className="path-step">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h3>🏗️ Construcción con Google Sites</h3>
                  <p>Crea tu primer sitio web completo usando las herramientas visuales de Google Sites.</p>
                  <div className="step-topics">
                    <span className="topic">Layouts</span>
                    <span className="topic">Contenido</span>
                    <span className="topic">Responsive</span>
                  </div>
                </div>
              </div>
              
              <div className="path-arrow">↓</div>
              
              <div className="path-step">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h3>🎨 Diseño Profesional con Figma</h3>
                  <p>Transforma tu sitio en un diseño profesional usando las herramientas de Figma.</p>
                  <div className="step-topics">
                    <span className="topic">Wireframes</span>
                    <span className="topic">UI Design</span>
                    <span className="topic">Prototipos</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </details>

        {/* Sección: ¿Por qué esta metodología? */}
        <details className="content-section">
          <summary>
            <h2>🤔 ¿Por qué esta metodología?</h2>
          </summary>
          <div className="section-content">
            <div className="methodology-explanation">
              <div className="method-card">
                <h3>🚀 Aprendizaje Progresivo</h3>
                <p>Comenzamos con herramientas no-code para que entiendas los conceptos sin la complejidad del código.</p>
              </div>
              
              <div className="method-card">
                <h3>🧠 Fundamentos Sólidos</h3>
                <p>Google Sites te enseña estructura web, mientras Figma desarrolla tu ojo para el diseño.</p>
              </div>
              
              <div className="method-card">
                <h3>🎯 Preparación Real</h3>
                <p>Al final, tendrás las habilidades base para saltar a WordPress o desarrollo frontend completo.</p>
              </div>
            </div>
          </div>
        </details>

        {/* Sección: Herramientas que utilizaremos */}
        <details className="content-section">
          <summary>
            <h2>🛠️ Herramientas que utilizaremos</h2>
          </summary>
          <div className="section-content">
            <div className="tools-grid">
              <div className="tool-card">
                <div className="tool-logo google-sites">🌐</div>
                <h3>Google Sites</h3>
                <p><strong>Gratis</strong> • Constructor visual</p>
                <ul>
                  <li>No requiere programación</li>
                  <li>Integración con Google Workspace</li>
                  <li>Hosting gratuito</li>
                  <li>Responsive automático</li>
                </ul>
              </div>
              
              <div className="tool-card">
                <div className="tool-logo figma">🎨</div>
                <h3>Figma</h3>
                <p><strong>Gratis</strong> • Diseño colaborativo</p>
                <ul>
                  <li>Herramientas profesionales de diseño</li>
                  <li>Prototipado interactivo</li>
                  <li>Colaboración en tiempo real</li>
                  <li>Exportación para desarrollo</li>
                </ul>
              </div>
            </div>
          </div>
        </details>

        {/* Sección: Comparativa de metodologías */}
        <details className="content-section">
          <summary>
            <h2>📊 Comparativa: Métodos de Aprendizaje Web</h2>
          </summary>
          <div className="section-content">
            <div className="comparison-table">
              <table>
                <thead>
                  <tr>
                    <th>Enfoque</th>
                    <th>Tiempo de Aprendizaje</th>
                    <th>Curva de Dificultad</th>
                    <th>Resultados Inmediatos</th>
                    <th>Preparación para Código</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="our-method">
                    <td><strong>🎯 Nuestro Método</strong><br/>(Sites → Figma → WordPress)</td>
                    <td>2-3 semanas</td>
                    <td>Suave</td>
                    <td>Alta</td>
                    <td>Excelente</td>
                  </tr>
                  <tr>
                    <td>Directo a Código<br/>(HTML/CSS desde cero)</td>
                    <td>2-3 meses</td>
                    <td>Empinada</td>
                    <td>Baja</td>
                    <td>Excelente</td>
                  </tr>
                  <tr>
                    <td>Solo WordPress<br/>(Sin fundamentos)</td>
                    <td>1-2 semanas</td>
                    <td>Media</td>
                    <td>Media</td>
                    <td>Limitada</td>
                  </tr>
                  <tr>
                    <td>Solo Constructores<br/>(Wix, Squarespace)</td>
                    <td>1 semana</td>
                    <td>Baja</td>
                    <td>Alta</td>
                    <td>Muy Limitada</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </details>

        {/* Sección: Esquema del curso */}
        <details className="content-section">
          <summary>
            <h2>📋 Esquema Completo del Curso</h2>
          </summary>
          <div className="section-content">
            <div className="course-outline">
              <div className="module-outline">
                <h3>📚 Módulo 1: Google Sites</h3>
                <div className="lessons-list">
                  <div className="lesson">
                    <span className="lesson-number">1.1</span>
                    <span className="lesson-title">Fundamentos de sitios web</span>
                    <span className="lesson-duration">45 min</span>
                  </div>
                  <div className="lesson">
                    <span className="lesson-number">1.2</span>
                    <span className="lesson-title">Tu primera página en Google Sites</span>
                    <span className="lesson-duration">60 min</span>
                  </div>
                  <div className="lesson">
                    <span className="lesson-number">1.3</span>
                    <span className="lesson-title">Estructuración del contenido</span>
                    <span className="lesson-duration">75 min</span>
                  </div>
                  <div className="lesson">
                    <span className="lesson-number">1.4</span>
                    <span className="lesson-title">Optimización y publicación</span>
                    <span className="lesson-duration">45 min</span>
                  </div>
                </div>
              </div>
              
              <div className="module-outline">
                <h3>🎨 Módulo 2: Figma</h3>
                <div className="lessons-list">
                  <div className="lesson">
                    <span className="lesson-number">2.1</span>
                    <span className="lesson-title">Introducción al diseño web</span>
                    <span className="lesson-duration">60 min</span>
                  </div>
                  <div className="lesson">
                    <span className="lesson-number">2.2</span>
                    <span className="lesson-title">Recreando tu sitio en Figma</span>
                    <span className="lesson-duration">90 min</span>
                  </div>
                  <div className="lesson">
                    <span className="lesson-number">2.3</span>
                    <span className="lesson-title">Mejorando el diseño</span>
                    <span className="lesson-duration">75 min</span>
                  </div>
                  <div className="lesson">
                    <span className="lesson-number">2.4</span>
                    <span className="lesson-title">Prototipado interactivo</span>
                    <span className="lesson-duration">60 min</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </details>

        {/* Call to Action */}
        <div className="cta-section">
          <h2>🚀 ¿Listo para comenzar?</h2>
          <p>Inicia tu viaje seleccionando el <strong>Módulo Google Sites</strong> en el menú lateral.</p>
          <div className="cta-stats">
            <div className="stat">
              <div className="stat-number">8</div>
              <div className="stat-label">Lecciones</div>
            </div>
            <div className="stat">
              <div className="stat-number">8h</div>
              <div className="stat-label">Duración</div>
            </div>
            <div className="stat">
              <div className="stat-number">2</div>
              <div className="stat-label">Proyectos</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Introduccion