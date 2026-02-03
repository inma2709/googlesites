import React, { useState } from 'react'
import './ModuloFigma.css'

const ModuloFigma = () => {
  const [currentLesson, setCurrentLesson] = useState('introduccion_diseño')

  const lessons = {
    introduccion_diseño: {
      title: '2.1 Introducción al Diseño Web',
      icon: '🎨',
      duration: '60 min',
      objective: 'Entender los fundamentos del diseño web y UI/UX'
    },
    recreando_figma: {
      title: '2.2 Recreando tu Sitio en Figma',
      icon: '🔄',
      duration: '90 min',
      objective: 'Transformar tu sitio de Google Sites en un diseño de Figma'
    },
    mejorando_diseño: {
      title: '2.3 Mejorando el Diseño',
      icon: '✨',
      duration: '75 min',
      objective: 'Aplicar principios de diseño profesional'
    },
    prototipado: {
      title: '2.4 Prototipado Interactivo',
      icon: '🔗',
      duration: '60 min',
      objective: 'Crear prototipos clickeables y navegables'
    }
  }

  const renderLessonContent = () => {
    switch (currentLesson) {
      case 'introduccion_diseño':
        return <IntroduccionDiseñoLesson />
      case 'recreando_figma':
        return <RecreandoFigmaLesson />
      case 'mejorando_diseño':
        return <MejorandoDiseñoLesson />
      case 'prototipado':
        return <PrototipadoLesson />
      default:
        return <IntroduccionDiseñoLesson />
    }
  }

  return (
    <div className="module-content">
      <div className="module-header">
        <h1>🎨 Módulo 2: Figma</h1>
        <p className="module-description">
          Transforma tu sitio web en un diseño profesional usando Figma. Aprende los fundamentos del diseño web, UI/UX y prototipado interactivo.
        </p>
      </div>

      {/* Navegación de lecciones */}
      <div className="lessons-navigation">
        <h3>🎨 Lecciones de Diseño</h3>
        <div className="lessons-grid">
          {Object.entries(lessons).map(([key, lesson]) => (
            <button
              key={key}
              className={`lesson-button ${currentLesson === key ? 'active' : ''}`}
              onClick={() => setCurrentLesson(key)}
            >
              <div className="lesson-icon">{lesson.icon}</div>
              <div className="lesson-info">
                <h4>{lesson.title}</h4>
                <p>{lesson.objective}</p>
                <div className="lesson-duration">{lesson.duration}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Contenido de la lección */}
      <div className="lesson-content">
        <div className="lesson-wrapper">
          <div className="lesson-header">
            <h2>{lessons[currentLesson].icon} {lessons[currentLesson].title}</h2>
            <div className="lesson-meta">
              <span>⏱️ {lessons[currentLesson].duration}</span>
              <span>🎯 {lessons[currentLesson].objective}</span>
            </div>
          </div>
          {renderLessonContent()}
        </div>
      </div>
    </div>
  )
}

// Componente de la lección Introducción al Diseño
const IntroduccionDiseñoLesson = () => (
  <div className="lesson-content">
    {/* ¿Qué es el diseño web? */}
    <details className="content-section" open>
      <summary>
        <h2>🎨 ¿Qué es el diseño web profesional?</h2>
      </summary>
      <div className="section-content">
        <div className="concept-explanation">
          <p className="intro-text">
            El diseño web es como la <strong>arquitectura interior</strong> de tu casa digital. Mientras que Google Sites te ayudó a construir las habitaciones, ahora vamos a decorarlas de manera profesional y estratégica.
          </p>
          
          <div className="analogy-box">
            <h4>🏠 Del constructor al diseñador de interiores</h4>
            <div className="analogy-comparison">
              <div className="comparison-item">
                <div className="house-part">Google Sites</div>
                <div className="arrow">→</div>
                <div className="web-part">Constructor (estructura funcional)</div>
              </div>
              <div className="comparison-item">
                <div className="house-part">Figma</div>
                <div className="arrow">→</div>
                <div className="web-part">Diseñador de interiores (belleza + funcionalidad)</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </details>

    {/* Fundamentos de UI/UX */}
    <details className="content-section">
      <summary>
        <h2>🧠 UI vs UX: Las dos caras del diseño web</h2>
      </summary>
      <div className="section-content">
        <div className="ui-ux-comparison">
          <div className="comparison-cards">
            <div className="ui-card">
              <div className="card-icon">🎨</div>
              <h3>UI - User Interface</h3>
              <h4>"Cómo se VE"</h4>
              <ul>
                <li>Colores y tipografías</li>
                <li>Botones y elementos visuales</li>
                <li>Espaciado y layout</li>
                <li>Iconografía y imágenes</li>
                <li>Consistencia visual</li>
              </ul>
              <div className="example-box">
                <strong>💡 Ejemplo:</strong> Un botón azul con esquinas redondeadas y sombra que dice "Comprar ahora"
              </div>
            </div>
            
            <div className="ux-card">
              <div className="card-icon">🧭</div>
              <h3>UX - User Experience</h3>
              <h4>"Cómo se USA"</h4>
              <ul>
                <li>Facilidad de navegación</li>
                <li>Flujo lógico de acciones</li>
                <li>Tiempo de carga</li>
                <li>Usabilidad en móviles</li>
                <li>Satisfacción del usuario</li>
              </ul>
              <div className="example-box">
                <strong>💡 Ejemplo:</strong> Ese botón está ubicado donde el usuario espera encontrarlo y lo lleva directamente al checkout
              </div>
            </div>
          </div>
          
          <div className="ui-ux-together">
            <h4>🤝 UI + UX = Diseño web exitoso</h4>
            <p>Un sitio web profesional necesita ambos: ser bello (UI) y ser fácil de usar (UX). Figma te ayuda a diseñar ambos aspectos antes de implementar.</p>
          </div>
        </div>
      </div>
    </details>

    {/* Principios fundamentales */}
    <details className="content-section">
      <summary>
        <h2>📐 Los 6 principios fundamentales del diseño web</h2>
      </summary>
      <div className="section-content">
        <div className="design-principles">
          <div className="principle-card">
            <div className="principle-number">1</div>
            <div className="principle-content">
              <h4>🎯 Jerarquía Visual</h4>
              <p>Los elementos más importantes deben destacar más. Tu ojo debe ir primero a lo más relevante.</p>
              <div className="principle-example">
                <div className="hierarchy-demo">
                  <h1 style={{fontSize: '2rem', margin: '0.5rem 0'}}>Título Principal</h1>
                  <h3 style={{fontSize: '1.2rem', margin: '0.3rem 0', color: '#666'}}>Subtítulo secundario</h3>
                  <p style={{fontSize: '1rem', margin: '0.2rem 0', color: '#888'}}>Texto de apoyo con menor relevancia visual</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="principle-card">
            <div className="principle-number">2</div>
            <div className="principle-content">
              <h4>⚖️ Equilibrio y Espaciado</h4>
              <p>Los elementos necesitan "respirar". El espacio en blanco es tan importante como el contenido.</p>
              <div className="principle-example">
                <div className="spacing-demo">
                  <div className="bad-spacing">❌ Textomuyjunto</div>
                  <div className="good-spacing">✅ Texto bien espaciado</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="principle-card">
            <div className="principle-number">3</div>
            <div className="principle-content">
              <h4>🌈 Paleta de Colores Coherente</h4>
              <p>Máximo 3-4 colores principales. Cada color debe tener un propósito específico.</p>
              <div className="principle-example">
                <div className="color-palette">
                  <div className="color primary">#667eea</div>
                  <div className="color secondary">#764ba2</div>
                  <div className="color accent">#ffd700</div>
                  <div className="color neutral">#f8f9fa</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="principle-card">
            <div className="principle-number">4</div>
            <div className="principle-content">
              <h4>🔤 Tipografía Legible</h4>
              <p>Máximo 2 familias tipográficas. Una para títulos, otra para cuerpo de texto.</p>
              <div className="principle-example">
                <div className="typography-demo">
                  <div className="heading-font">Título con personalidad</div>
                  <div className="body-font">Texto de lectura cómoda y clara para el contenido principal del sitio web.</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="principle-card">
            <div className="principle-number">5</div>
            <div className="principle-content">
              <h4>🔁 Consistencia</h4>
              <p>Los elementos similares deben verse similares. Botones, títulos y espaciados coherentes.</p>
              <div className="principle-example">
                <div className="consistency-demo">
                  <button className="consistent-btn">Botón 1</button>
                  <button className="consistent-btn">Botón 2</button>
                  <button className="consistent-btn">Botón 3</button>
                </div>
              </div>
            </div>
          </div>
          
          <div className="principle-card">
            <div className="principle-number">6</div>
            <div className="principle-content">
              <h4>📱 Responsive First</h4>
              <p>Diseña pensando primero en móvil, luego adapta a pantallas más grandes.</p>
              <div className="principle-example">
                <div className="responsive-demo">
                  <div className="mobile-first">📱 Móvil primero</div>
                  <div className="then-desktop">→ 🖥️ Luego desktop</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </details>

    {/* Por qué Figma */}
    <details className="content-section">
      <summary>
        <h2>💡 ¿Por qué usar Figma para diseñar?</h2>
      </summary>
      <div className="section-content">
        <div className="figma-benefits">
          <div className="benefit-category">
            <h4>🎯 Para tu Aprendizaje</h4>
            <ul>
              <li><strong>Experimentación segura:</strong> Prueba ideas sin romper tu sitio real</li>
              <li><strong>Pensamiento visual:</strong> Desarrolla tu ojo para el diseño</li>
              <li><strong>Comprensión profunda:</strong> Entiendes cada decisión de diseño</li>
              <li><strong>Portfolio profesional:</strong> Tus diseños se ven como de un pro</li>
            </ul>
          </div>
          
          <div className="benefit-category">
            <h4>🔧 Para tu Flujo de Trabajo</h4>
            <ul>
              <li><strong>Prototipado rápido:</strong> Testea ideas antes de implementar</li>
              <li><strong>Colaboración fácil:</strong> Comparte diseños con clientes/equipo</li>
              <li><strong>Sistemas de componentes:</strong> Reutiliza elementos de diseño</li>
              <li><strong>Preparación para desarrollo:</strong> Assets listos para WordPress/código</li>
            </ul>
          </div>
          
          <div className="benefit-category">
            <h4>🚀 Para tu Futuro Profesional</h4>
            <ul>
              <li><strong>Herramienta estándar:</strong> Usada por equipos en todo el mundo</li>
              <li><strong>Habilidad valiosa:</strong> Muy demandada en el mercado</li>
              <li><strong>Comunicación visual:</strong> Habla el idioma de diseñadores y desarrolladores</li>
              <li><strong>Pensamiento estratégico:</strong> No solo haces, sino que planificas</li>
            </ul>
          </div>
        </div>
      </div>
    </details>

    {/* El proceso de diseño */}
    <details className="content-section">
      <summary>
        <h2>🔄 El proceso de diseño web profesional</h2>
      </summary>
      <div className="section-content">
        <div className="design-process">
          <div className="process-step">
            <div className="step-number">1</div>
            <div className="step-content">
              <h4>🔍 Investigación y Análisis</h4>
              <p>Analiza tu sitio actual, identifica problemas y oportunidades de mejora.</p>
              <div className="process-actions">
                <span className="action">Audit visual</span>
                <span className="action">Análisis de usabilidad</span>
                <span className="action">Benchmarking</span>
              </div>
            </div>
          </div>
          
          <div className="process-arrow">↓</div>
          
          <div className="process-step">
            <div className="step-number">2</div>
            <div className="step-content">
              <h4>✏️ Wireframes</h4>
              <p>Esquemas básicos que muestran la estructura y organización del contenido.</p>
              <div className="process-actions">
                <span className="action">Layout básico</span>
                <span className="action">Jerarquía</span>
                <span className="action">Navegación</span>
              </div>
            </div>
          </div>
          
          <div className="process-arrow">↓</div>
          
          <div className="process-step">
            <div className="step-number">3</div>
            <div className="step-content">
              <h4>🎨 Diseño Visual</h4>
              <p>Aplicar colores, tipografías, imágenes y crear la identidad visual.</p>
              <div className="process-actions">
                <span className="action">Paleta de colores</span>
                <span className="action">Tipografía</span>
                <span className="action">Elementos visuales</span>
              </div>
            </div>
          </div>
          
          <div className="process-arrow">↓</div>
          
          <div className="process-step">
            <div className="step-number">4</div>
            <div className="step-content">
              <h4>🔗 Prototipo Interactivo</h4>
              <p>Conectar pantallas para simular la experiencia real de navegación.</p>
              <div className="process-actions">
                <span className="action">Enlaces</span>
                <span className="action">Transiciones</span>
                <span className="action">Testing</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </details>

    {/* Ejercicio de análisis */}
    <div className="practical-exercise">
      <h3>🔍 Ejercicio: Analiza tu sitio actual</h3>
      <div className="exercise-content">
        <div className="exercise-challenge">
          <h4>Auditoría visual de tu Google Sites</h4>
          
          <div className="analysis-framework">
            <div className="analysis-section">
              <h5>🎨 Análisis Visual</h5>
              <div className="analysis-questions">
                <div className="question">
                  <label>¿Qué es lo primero que ves al entrar a tu sitio?</label>
                  <textarea placeholder="Describe tu primera impresión..."></textarea>
                </div>
                <div className="question">
                  <label>¿Los colores transmiten la personalidad/mensaje correcto?</label>
                  <div className="options">
                    <label><input type="radio" name="colors" /> Sí, perfectamente</label>
                    <label><input type="radio" name="colors" /> Más o menos</label>
                    <label><input type="radio" name="colors" /> No, necesita cambios</label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="analysis-section">
              <h5>🧭 Análisis de Usabilidad</h5>
              <div className="analysis-questions">
                <div className="question">
                  <label>¿Es fácil navegar por tu sitio?</label>
                  <div className="options">
                    <label><input type="radio" name="navigation" /> Muy fácil</label>
                    <label><input type="radio" name="navigation" /> Regular</label>
                    <label><input type="radio" name="navigation" /> Confuso</label>
                  </div>
                </div>
                <div className="question">
                  <label>¿Se entiende inmediatamente de qué trata tu sitio?</label>
                  <div className="options">
                    <label><input type="radio" name="clarity" /> Completamente claro</label>
                    <label><input type="radio" name="clarity" /> Necesita explicación</label>
                    <label><input type="radio" name="clarity" /> Es confuso</label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="analysis-section">
              <h5>📱 Análisis Móvil</h5>
              <div className="checklist">
                <div className="checklist-items">
                  <div className="checklist-item">
                    <input type="checkbox" />
                    <span>Se ve bien en teléfono</span>
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    <span>Botones fáciles de tocar</span>
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    <span>Texto legible sin zoom</span>
                  </div>
                  <div className="checklist-item">
                    <input type="checkbox" />
                    <span>Carga rápidamente</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="exercise-note">
            <strong>💡 Guarda tus respuestas:</strong> Esta información te ayudará a identificar qué mejorar cuando diseñes en Figma.
          </div>
        </div>
      </div>
    </div>

    {/* Navegación */}
    <div className="lesson-navigation">
      <button className="nav-button secondary" disabled>
        ← Lección Anterior
      </button>
      <button className="nav-button primary">
        Recreando en Figma →
      </button>
    </div>
  </div>
)

// Aquí irían los otros componentes de lecciones de Figma...
const RecreandoFigmaLesson = () => (
  <div className="lesson-content">
    <p>Contenido de la lección "Recreando tu Sitio en Figma" - Por implementar</p>
  </div>
)

const MejorandoDiseñoLesson = () => (
  <div className="lesson-content">
    <p>Contenido de la lección "Mejorando el Diseño" - Por implementar</p>
  </div>
)

const PrototipadoLesson = () => (
  <div className="lesson-content">
    <p>Contenido de la lección "Prototipado Interactivo" - Por implementar</p>
  </div>
)

export default ModuloFigma