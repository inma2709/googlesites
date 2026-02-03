import React, { useState } from 'react'
import './ModuloGoogleSites.css'

const ModuloGoogleSites = () => {
  const [currentLesson, setCurrentLesson] = useState('fundamentos')

  const lessons = [
    {
      id: 'fundamentos',
      title: 'Fundamentos de Sitios Web',
      icon: '🌐',
      duration: '45 min',
      objective: 'Comprender qué es un sitio web y sus componentes básicos'
    },
    {
      id: 'primera_pagina',
      title: 'Tu Primera Página en Google Sites',
      icon: '🚀',
      duration: '60 min',
      objective: 'Crear tu primer sitio web usando Google Sites'
    },
    {
      id: 'estructura_contenido',
      title: 'Estructuración del Contenido',
      icon: '🏗️',
      duration: '75 min',
      objective: 'Organizar y estructurar el contenido de manera efectiva'
    },
    {
      id: 'optimizacion',
      title: 'Optimización y Publicación',
      icon: '📱',
      duration: '45 min',
      objetivo: 'Optimizar para móviles y publicar el sitio web'
    }
  ]

  const renderLessonContent = () => {
    switch (currentLesson) {
      case 'fundamentos':
        return <FundamentosLesson />
      case 'primera_pagina':
        return <PrimeraPaginaLesson />
      case 'estructura_contenido':
        return <EstructuraContenidoLesson />
      case 'optimizacion':
        return <OptimizacionLesson />
      default:
        return <FundamentosLesson />
    }
  }

  return (
    <div className="module-content">
      <div className="module-header">
        <h1>🌐 Módulo Google Sites: Crear sitios web sin código</h1>
        <p className="module-description">
          Aprende a crear sitios web profesionales usando Google Sites, entendiendo la estructura y fundamentos del desarrollo web.
        </p>
      </div>

      {/* Navegación de lecciones */}
      <div className="lessons-navigation">
        <h3>📚 Lecciones del Módulo</h3>
        <div className="lessons-grid">
          {lessons.map(lesson => (
            <button
              key={lesson.id}
              className={`lesson-button ${currentLesson === lesson.id ? 'active' : ''}`}
              onClick={() => setCurrentLesson(lesson.id)}
            >
              <div className="lesson-icon">{lesson.icon}</div>
              <div className="lesson-info">
                <h4>{lesson.title}</h4>
                <p>{lesson.objective}</p>
                <span className="lesson-duration">{lesson.duration}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Contenido de la lección actual */}
      <div className="lesson-content">
        {renderLessonContent()}
      </div>
    </div>
  )
}

// Lección 1: Fundamentos
const LeccionFundamentos = () => (
  <div className="lesson-wrapper">
    <div className="lesson-header">
      <h2>🏛️ Lección 1: Fundamentos de sitios web</h2>
      <div className="lesson-meta">
        <span className="duration">⏱️ 45 minutos</span>
        <span className="level">📊 Nivel: Principiante</span>
      </div>
    </div>

    {/* ¿Qué es un sitio web? */}
    <details className="content-section" open>
      <summary>
        <h3>🌍 ¿Qué es un sitio web?</h3>
      </summary>
      <div className="section-content">
        <div className="concept-explanation">
          <p className="intro-text">
            Un sitio web es como una <strong>casa digital</strong> en internet. Así como una casa tiene habitaciones con diferentes propósitos, un sitio web tiene páginas con diferentes contenidos.
          </p>
          
          <div className="analogy-box">
            <h4>🏠 Analogía: Tu sitio web es como una casa</h4>
            <div className="analogy-comparison">
              <div className="comparison-item">
                <div className="house-part">🚪 Puerta de entrada</div>
                <div className="arrow">→</div>
                <div className="web-part">Página de inicio (Homepage)</div>
              </div>
              <div className="comparison-item">
                <div className="house-part">📋 Directorio/plano</div>
                <div className="arrow">→</div>
                <div className="web-part">Menú de navegación</div>
              </div>
              <div className="comparison-item">
                <div className="house-part">🛏️ Habitaciones</div>
                <div className="arrow">→</div>
                <div className="web-part">Páginas internas</div>
              </div>
              <div className="comparison-item">
                <div className="house-part">📮 Dirección postal</div>
                <div className="arrow">→</div>
                <div className="web-part">Dominio (URL)</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </details>

    {/* Componentes básicos */}
    <details className="content-section">
      <summary>
        <h3>🧩 Componentes básicos de un sitio web</h3>
      </summary>
      <div className="section-content">
        <div className="components-grid">
          <div className="component-card">
            <div className="component-icon">📄</div>
            <h4>Páginas</h4>
            <p>Cada "pantalla" de contenido en tu sitio. Como las páginas de un libro.</p>
            <div className="component-examples">
              <span>Inicio</span>
              <span>Acerca de</span>
              <span>Contacto</span>
            </div>
          </div>
          
          <div className="component-card">
            <div className="component-icon">🧭</div>
            <h4>Navegación</h4>
            <p>El "mapa" que ayuda a los visitantes a moverse por tu sitio.</p>
            <div className="component-examples">
              <span>Menú principal</span>
              <span>Enlaces</span>
              <span>Botones</span>
            </div>
          </div>
          
          <div className="component-card">
            <div className="component-icon">📝</div>
            <h4>Contenido</h4>
            <p>La información que quieres compartir: texto, imágenes, videos.</p>
            <div className="component-examples">
              <span>Textos</span>
              <span>Imágenes</span>
              <span>Videos</span>
            </div>
          </div>
          
          <div className="component-card">
            <div className="component-icon">🎨</div>
            <h4>Diseño</h4>
            <p>Cómo se ve tu sitio: colores, fuentes, distribución.</p>
            <div className="component-examples">
              <span>Colores</span>
              <span>Tipografías</span>
              <span>Layout</span>
            </div>
          </div>
        </div>
      </div>
    </details>

    {/* Tipos de sitios web */}
    <details className="content-section">
      <summary>
        <h3>🎯 Tipos de sitios web que puedes crear</h3>
      </summary>
      <div className="section-content">
        <div className="website-types">
          <div className="type-category">
            <h4>🏢 Sitios Corporativos</h4>
            <ul>
              <li><strong>Empresa:</strong> Mostrar servicios y contacto</li>
              <li><strong>Portfolio:</strong> Exhibir tu trabajo creativo</li>
              <li><strong>Currículum:</strong> Tu perfil profesional online</li>
            </ul>
          </div>
          
          <div className="type-category">
            <h4>🎓 Sitios Educativos</h4>
            <ul>
              <li><strong>Blog personal:</strong> Compartir conocimientos</li>
              <li><strong>Curso online:</strong> Enseñar habilidades</li>
              <li><strong>Documentación:</strong> Guías y tutoriales</li>
            </ul>
          </div>
          
          <div className="type-category">
            <h4>🎉 Sitios de Eventos</h4>
            <ul>
              <li><strong>Boda:</strong> Información para invitados</li>
              <li><strong>Conferencia:</strong> Programa y registro</li>
              <li><strong>Celebración:</strong> Detalles del evento</li>
            </ul>
          </div>
        </div>
      </div>
    </details>

    {/* ¿Por qué Google Sites? */}
    <details className="content-section">
      <summary>
        <h3>❓ ¿Por qué empezar con Google Sites?</h3>
      </summary>
      <div className="section-content">
        <div className="benefits-comparison">
          <div className="benefits-grid">
            <div className="benefit-card pros">
              <h4>✅ Ventajas de Google Sites</h4>
              <ul>
                <li><strong>Gratis y fácil:</strong> No necesitas saber programar</li>
                <li><strong>Hosting incluido:</strong> Tu sitio está en línea automáticamente</li>
                <li><strong>Responsive:</strong> Se ve bien en móviles y tablets</li>
                <li><strong>Integración:</strong> Conecta con Gmail, Drive, etc.</li>
                <li><strong>Colaborativo:</strong> Varias personas pueden editar</li>
              </ul>
            </div>
            
            <div className="benefit-card learning">
              <h4>🎓 Lo que aprenderás</h4>
              <ul>
                <li><strong>Estructura web:</strong> Cómo organizar información</li>
                <li><strong>Navegación:</strong> Crear menús intuitivos</li>
                <li><strong>Diseño básico:</strong> Principios de layout</li>
                <li><strong>Contenido:</strong> Escribir para web</li>
                <li><strong>UX básica:</strong> Experiencia del usuario</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </details>

    {/* Ejercicio práctico */}
    <div className="practical-exercise">
      <h3>💡 Ejercicio: Planifica tu primer sitio</h3>
      <div className="exercise-content">
        <p><strong>Antes de crear, vamos a planificar.</strong> Responde estas preguntas:</p>
        
        <div className="exercise-questions">
          <div className="question-box">
            <h4>1. ¿Cuál es el objetivo de tu sitio?</h4>
            <div className="options">
              <label><input type="radio" name="objetivo" /> Mostrar mi trabajo (Portfolio)</label>
              <label><input type="radio" name="objetivo" /> Información de mi negocio</label>
              <label><input type="radio" name="objetivo" /> Blog personal</label>
              <label><input type="radio" name="objetivo" /> Evento especial</label>
            </div>
          </div>
          
          <div className="question-box">
            <h4>2. ¿Quién visitará tu sitio?</h4>
            <div className="options">
              <label><input type="radio" name="audiencia" /> Clientes potenciales</label>
              <label><input type="radio" name="audiencia" /> Empleadores</label>
              <label><input type="radio" name="audiencia" /> Amigos y familia</label>
              <label><input type="radio" name="audiencia" /> Estudiantes</label>
            </div>
          </div>
          
          <div className="question-box">
            <h4>3. ¿Qué páginas necesitas?</h4>
            <div className="options checkboxes">
              <label><input type="checkbox" /> Inicio</label>
              <label><input type="checkbox" /> Acerca de mí</label>
              <label><input type="checkbox" /> Servicios/Productos</label>
              <label><input type="checkbox" /> Portfolio/Galería</label>
              <label><input type="checkbox" /> Blog/Noticias</label>
              <label><input type="checkbox" /> Contacto</label>
            </div>
          </div>
        </div>
        
        <div className="exercise-note">
          <strong>💡 Consejo:</strong> Empieza simple. Es mejor tener 3 páginas bien hechas que 10 páginas vacías.
        </div>
      </div>
    </div>

    {/* Navegación de lección */}
    <div className="lesson-navigation">
      <button className="nav-button secondary" disabled>
        ← Lección anterior
      </button>
      <button className="nav-button primary" onClick={() => {}}>
        Siguiente lección →
      </button>
    </div>
  </div>
)

// Lección 2: Primera página
const LeccionPrimeraPagina = () => (
  <div className="lesson-wrapper">
    <div className="lesson-header">
      <h2>🚀 Lección 2: Tu primera página en Google Sites</h2>
      <div className="lesson-meta">
        <span className="duration">⏱️ 60 minutos</span>
        <span className="level">📊 Nivel: Principiante</span>
      </div>
    </div>

    {/* Acceder a Google Sites */}
    <details className="content-section" open>
      <summary>
        <h3>🌐 Accediendo a Google Sites</h3>
      </summary>
      <div className="section-content">
        <div className="step-by-step">
          <div className="step">
            <div className="step-number">1</div>
            <div className="step-content">
              <h4>Ir a Google Sites</h4>
              <p>Abre tu navegador y ve a <strong>sites.google.com</strong></p>
              <div className="tip-box">
                <strong>💡 Tip:</strong> Asegúrate de estar logueado en tu cuenta de Google
              </div>
            </div>
          </div>
          
          <div className="step">
            <div className="step-number">2</div>
            <div className="step-content">
              <h4>Crear sitio nuevo</h4>
              <p>Haz clic en el botón <strong>"+"</strong> o "Crear nuevo sitio"</p>
              <div className="visual-guide">
                <div className="mockup-button">+ Crear nuevo sitio</div>
              </div>
            </div>
          </div>
          
          <div className="step">
            <div className="step-number">3</div>
            <div className="step-content">
              <h4>Elegir plantilla</h4>
              <p>Para esta lección, selecciona <strong>"Sitio en blanco"</strong></p>
              <div className="template-options">
                <div className="template selected">📄 Sitio en blanco</div>
                <div className="template">🏢 Empresa</div>
                <div className="template">🎨 Portfolio</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </details>

    {/* Interfaz de Google Sites */}
    <details className="content-section">
      <summary>
        <h3>🎛️ Conociendo la interfaz</h3>
      </summary>
      <div className="section-content">
        <div className="interface-explanation">
          <div className="interface-mockup">
            <div className="mockup-header">
              <span className="mockup-title">Mi primer sitio - Google Sites</span>
              <div className="mockup-buttons">
                <button>Vista previa</button>
                <button>Publicar</button>
              </div>
            </div>
            
            <div className="mockup-body">
              <div className="mockup-sidebar">
                <div className="tool-section">📄 Páginas</div>
                <div className="tool-section">🧩 Insertar</div>
                <div className="tool-section">🎨 Temas</div>
              </div>
              
              <div className="mockup-canvas">
                <div className="mockup-page">
                  <div className="page-title">Título de tu página</div>
                  <div className="page-content">Contenido aquí...</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="interface-legend">
            <h4>🔍 Elementos clave de la interfaz:</h4>
            <div className="legend-grid">
              <div className="legend-item">
                <div className="legend-icon">📄</div>
                <div className="legend-content">
                  <h5>Panel de Páginas</h5>
                  <p>Crea y organiza las páginas de tu sitio</p>
                </div>
              </div>
              
              <div className="legend-item">
                <div className="legend-icon">🧩</div>
                <div className="legend-content">
                  <h5>Panel de Insertar</h5>
                  <p>Agrega texto, imágenes, videos y más</p>
                </div>
              </div>
              
              <div className="legend-item">
                <div className="legend-icon">🎨</div>
                <div className="legend-content">
                  <h5>Panel de Temas</h5>
                  <p>Cambia el diseño y colores de tu sitio</p>
                </div>
              </div>
              
              <div className="legend-item">
                <div className="legend-icon">👁️</div>
                <div className="legend-content">
                  <h5>Vista Previa</h5>
                  <p>Ve cómo se verá tu sitio para los visitantes</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </details>

    {/* Crear tu primera página */}
    <details className="content-section">
      <summary>
        <h3>✨ Creando tu primera página</h3>
      </summary>
      <div className="section-content">
        <div className="creation-process">
          <h4>📝 Vamos a crear una página "Acerca de mí"</h4>
          
          <div className="step-by-step">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h4>Título del sitio</h4>
                <p>Haz clic donde dice "Título de tu página" y escribe tu nombre o el nombre de tu sitio</p>
                <div className="example-box">
                  <strong>Ejemplo:</strong> "María González - Diseñadora Gráfica"
                </div>
              </div>
            </div>
            
            <div className="step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h4>Agregar contenido</h4>
                <p>Haz clic en el área de contenido y selecciona "Cuadro de texto"</p>
                <div className="content-structure">
                  <h5>📋 Estructura sugerida:</h5>
                  <ul>
                    <li><strong>Introducción:</strong> Quién eres en 2-3 líneas</li>
                    <li><strong>Lo que haces:</strong> Tu profesión o pasión</li>
                    <li><strong>Experiencia:</strong> Algunos logros o proyectos</li>
                    <li><strong>Contacto:</strong> Cómo pueden contactarte</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h4>Agregar una imagen</h4>
                <p>En el panel "Insertar", selecciona "Imagen" y sube una foto tuya o relacionada con tu trabajo</p>
                <div className="image-tips">
                  <h5>💡 Tips para imágenes:</h5>
                  <ul>
                    <li>Usa imágenes de buena calidad (no pixeladas)</li>
                    <li>Prefiere formato horizontal para banners</li>
                    <li>Asegúrate de tener derechos sobre la imagen</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </details>

    {/* Ejercicio práctico */}
    <div className="practical-exercise">
      <h3>🎯 Ejercicio práctico: Tu página de inicio</h3>
      <div className="exercise-content">
        <div className="exercise-challenge">
          <h4>🚀 Desafío: Crea tu página de inicio en 30 minutos</h4>
          
          <div className="checklist">
            <h5>✅ Lista de verificación:</h5>
            <div className="checklist-items">
              <label className="checklist-item">
                <input type="checkbox" />
                <span>Título atractivo que diga quién eres</span>
              </label>
              <label className="checklist-item">
                <input type="checkbox" />
                <span>Una foto tuya o imagen representativa</span>
              </label>
              <label className="checklist-item">
                <input type="checkbox" />
                <span>Texto de introducción (50-100 palabras)</span>
              </label>
              <label className="checklist-item">
                <input type="checkbox" />
                <span>Información sobre lo que haces</span>
              </label>
              <label className="checklist-item">
                <input type="checkbox" />
                <span>Forma de contactarte</span>
              </label>
              <label className="checklist-item">
                <input type="checkbox" />
                <span>Vista previa para verificar que se vea bien</span>
              </label>
            </div>
          </div>
          
          <div className="example-content">
            <h5>📝 Ejemplo de contenido:</h5>
            <div className="content-example">
              <h6>Título:</h6>
              <p><strong>"Ana Martínez - Fotógrafa Profesional"</strong></p>
              
              <h6>Introducción:</h6>
              <p>"Hola, soy Ana, una fotógrafa especializada en retratos y eventos. Me apasiona capturar momentos únicos y crear recuerdos que duran para siempre."</p>
              
              <h6>Servicios:</h6>
              <p>"Ofrezco sesiones de retratos, fotografía de bodas, eventos corporativos y sesiones familiares."</p>
              
              <h6>Contacto:</h6>
              <p>"Escríbeme a ana@fotografias.com o llámame al 555-0123"</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Navegación de lección */}
    <div className="lesson-navigation">
      <button className="nav-button secondary">
        ← Lección anterior
      </button>
      <button className="nav-button primary">
        Siguiente lección →
      </button>
    </div>
  </div>
)

// Lección 3: Estructuración
const LeccionEstructuracion = () => (
  <div className="lesson-wrapper">
    <div className="lesson-header">
      <h2>🏗️ Lección 3: Estructuración del contenido</h2>
      <div className="lesson-meta">
        <span className="duration">⏱️ 75 minutos</span>
        <span className="level">📊 Nivel: Intermedio</span>
      </div>
    </div>

    {/* Arquitectura de información */}
    <details className="content-section" open>
      <summary>
        <h3>📐 Arquitectura de información</h3>
      </summary>
      <div className="section-content">
        <div className="architecture-explanation">
          <p className="intro-text">
            La <strong>arquitectura de información</strong> es cómo organizas y estructuras el contenido de tu sitio web. Es como crear el plano de una casa antes de construirla.
          </p>
          
          <div className="site-structure-example">
            <h4>🌳 Ejemplo: Estructura típica de un sitio web</h4>
            <div className="tree-structure">
              <div className="tree-level level-0">
                <div className="tree-node root">🏠 Inicio</div>
              </div>
              
              <div className="tree-level level-1">
                <div className="tree-node">👤 Acerca de</div>
                <div className="tree-node">💼 Servicios</div>
                <div className="tree-node">📁 Portfolio</div>
                <div className="tree-node">📝 Blog</div>
                <div className="tree-node">📞 Contacto</div>
              </div>
              
              <div className="tree-level level-2">
                <div className="tree-subnode">→ Mi historia</div>
                <div className="tree-subnode">→ Diseño web</div>
                <div className="tree-subnode">→ Proyecto 1</div>
                <div className="tree-subnode">→ Artículo reciente</div>
                <div className="tree-subnode">→ Formulario</div>
              </div>
              
              <div className="tree-level level-2">
                <div className="tree-subnode">→ Experiencia</div>
                <div className="tree-subnode">→ Consultoría</div>
                <div className="tree-subnode">→ Proyecto 2</div>
                <div className="tree-subnode">→ Archivo</div>
                <div className="tree-subnode">→ Ubicación</div>
              </div>
            </div>
          </div>
          
          <div className="structure-principles">
            <h4>📋 Principios de buena estructura:</h4>
            <div className="principles-grid">
              <div className="principle">
                <div className="principle-icon">🎯</div>
                <h5>Claridad</h5>
                <p>Los visitantes deben entender inmediatamente dónde están y cómo navegar</p>
              </div>
              
              <div className="principle">
                <div className="principle-icon">🔢</div>
                <h5>Regla del 7±2</h5>
                <p>No pongas más de 7 elementos en tu menú principal</p>
              </div>
              
              <div className="principle">
                <div className="principle-icon">🏃</div>
                <h5>3 clics máximo</h5>
                <p>Los usuarios deben encontrar cualquier información en máximo 3 clics</p>
              </div>
              
              <div className="principle">
                <div className="principle-icon">🏠</div>
                <h5>Ruta de regreso</h5>
                <p>Siempre debe ser fácil volver al inicio o la página anterior</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </details>

    {/* Creando múltiples páginas */}
    <details className="content-section">
      <summary>
        <h3>📄 Creando múltiples páginas</h3>
      </summary>
      <div className="section-content">
        <div className="pages-creation">
          <h4>➕ Cómo agregar páginas en Google Sites</h4>
          
          <div className="step-by-step">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h4>Acceder al panel de páginas</h4>
                <p>En el panel izquierdo, haz clic en "Páginas" (icono 📄)</p>
              </div>
            </div>
            
            <div className="step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h4>Agregar nueva página</h4>
                <p>Haz clic en el icono "+" al lado de "Páginas"</p>
                <div className="page-options">
                  <div className="option">📄 Página nueva</div>
                  <div className="option">📁 Subpágina</div>
                  <div className="option">🔗 Enlace externo</div>
                </div>
              </div>
            </div>
            
            <div className="step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h4>Nombrar la página</h4>
                <p>Dale un nombre descriptivo y claro</p>
                <div className="naming-examples">
                  <div className="good-names">
                    <h5>✅ Buenos nombres:</h5>
                    <ul>
                      <li>"Acerca de mí"</li>
                      <li>"Mis servicios"</li>
                      <li>"Portfolio"</li>
                      <li>"Contacto"</li>
                    </ul>
                  </div>
                  
                  <div className="bad-names">
                    <h5>❌ Evita nombres como:</h5>
                    <ul>
                      <li>"Página 1"</li>
                      <li>"Nueva página"</li>
                      <li>"Stuff"</li>
                      <li>"Info"</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </details>

    {/* Menú de navegación */}
    <details className="content-section">
      <summary>
        <h3>🧭 Diseñando el menú de navegación</h3>
      </summary>
      <div className="section-content">
        <div className="navigation-design">
          <p>Un buen menú de navegación es como las señales de tráfico: debe ser claro, visible y fácil de seguir.</p>
          
          <div className="menu-types">
            <h4>🎨 Tipos de menú en Google Sites</h4>
            
            <div className="menu-examples">
              <div className="menu-type">
                <h5>📊 Menú horizontal (recomendado)</h5>
                <div className="menu-mockup horizontal">
                  <div className="menu-item">Inicio</div>
                  <div className="menu-item">Acerca</div>
                  <div className="menu-item">Servicios</div>
                  <div className="menu-item">Portfolio</div>
                  <div className="menu-item">Contacto</div>
                </div>
                <p><strong>Ventajas:</strong> Estándar, familiar para usuarios, funciona en móviles</p>
              </div>
              
              <div className="menu-type">
                <h5>📋 Menú lateral</h5>
                <div className="menu-mockup vertical">
                  <div className="menu-item">📄 Inicio</div>
                  <div className="menu-item">👤 Acerca</div>
                  <div className="menu-item">💼 Servicios</div>
                  <div className="menu-item">📁 Portfolio</div>
                  <div className="menu-item">📞 Contacto</div>
                </div>
                <p><strong>Ventajas:</strong> Más espacio, puede incluir iconos</p>
              </div>
            </div>
          </div>
          
          <div className="menu-best-practices">
            <h4>💡 Mejores prácticas para menús</h4>
            <div className="practices-grid">
              <div className="practice-card">
                <h5>📝 Nombres claros</h5>
                <p>Usa palabras que tu audiencia entienda inmediatamente</p>
                <div className="practice-example">
                  <span className="good">✅ "Mis servicios"</span><br/>
                  <span className="bad">❌ "Lo que hago"</span>
                </div>
              </div>
              
              <div className="practice-card">
                <h5>🔢 Orden lógico</h5>
                <p>Organiza de lo más importante a lo menos importante</p>
                <div className="practice-example">
                  <span className="order">1. Inicio → 2. Servicios → 3. Acerca → 4. Contacto</span>
                </div>
              </div>
              
              <div className="practice-card">
                <h5>📱 Responsivo</h5>
                <p>Verifica que funcione bien en móviles</p>
                <div className="practice-example">
                  <span className="tip">💡 Usa la vista previa móvil de Google Sites</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </details>

    {/* Ejercicio práctico */}
    <div className="practical-exercise">
      <h3>🎯 Ejercicio: Estructura tu sitio completo</h3>
      <div className="exercise-content">
        <div className="exercise-challenge">
          <h4>🏗️ Desafío: Crea una estructura de 5 páginas</h4>
          
          <div className="structure-template">
            <h5>📋 Plantilla sugerida:</h5>
            
            <div className="page-templates">
              <div className="page-template">
                <h6>🏠 Página de Inicio</h6>
                <ul>
                  <li>Título atractivo</li>
                  <li>Breve introducción (2-3 líneas)</li>
                  <li>Imagen principal</li>
                  <li>Llamada a la acción</li>
                </ul>
              </div>
              
              <div className="page-template">
                <h6>👤 Acerca de Mí</h6>
                <ul>
                  <li>Tu historia personal/profesional</li>
                  <li>Foto personal</li>
                  <li>Habilidades o experiencia</li>
                  <li>Valores o filosofía</li>
                </ul>
              </div>
              
              <div className="page-template">
                <h6>💼 Servicios/Trabajo</h6>
                <ul>
                  <li>Lista de servicios que ofreces</li>
                  <li>Descripción de cada servicio</li>
                  <li>Precios (opcional)</li>
                  <li>Ejemplos o testimonios</li>
                </ul>
              </div>
              
              <div className="page-template">
                <h6>📁 Portfolio/Galería</h6>
                <ul>
                  <li>Ejemplos de tu trabajo</li>
                  <li>Imágenes de calidad</li>
                  <li>Descripciones breves</li>
                  <li>Enlaces a proyectos</li>
                </ul>
              </div>
              
              <div className="page-template">
                <h6>📞 Contacto</h6>
                <ul>
                  <li>Formulario de contacto</li>
                  <li>Email y teléfono</li>
                  <li>Ubicación (si aplica)</li>
                  <li>Redes sociales</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="exercise-checklist">
            <h5>✅ Verificación final:</h5>
            <div className="checklist-items">
              <label className="checklist-item">
                <input type="checkbox" />
                <span>Todas las páginas tienen contenido relevante</span>
              </label>
              <label className="checklist-item">
                <input type="checkbox" />
                <span>El menú de navegación es claro y funciona</span>
              </label>
              <label className="checklist-item">
                <input type="checkbox" />
                <span>Se puede navegar fácilmente entre páginas</span>
              </label>
              <label className="checklist-item">
                <input type="checkbox" />
                <span>El contenido está organizado lógicamente</span>
              </label>
              <label className="checklist-item">
                <input type="checkbox" />
                <span>Vista previa en móvil se ve bien</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Navegación de lección */}
    <div className="lesson-navigation">
      <button className="nav-button secondary">
        ← Lección anterior
      </button>
      <button className="nav-button primary">
        Siguiente lección →
      </button>
    </div>
  </div>
)

// Lección 4: Optimización
const LeccionOptimizacion = () => (
  <div className="lesson-wrapper">
    <div className="lesson-header">
      <h2>📱 Lección 4: Optimización y publicación</h2>
      <div className="lesson-meta">
        <span className="duration">⏱️ 45 minutos</span>
        <span className="level">📊 Nivel: Intermedio</span>
      </div>
    </div>

    {/* Optimización para móviles */}
    <details className="content-section" open>
      <summary>
        <h3>📱 Optimización para dispositivos móviles</h3>
      </summary>
      <div className="section-content">
        <div className="mobile-optimization">
          <p className="intro-text">
            Más del 60% de las visitas web son desde móviles. Tu sitio DEBE verse bien en teléfonos y tablets.
          </p>
          
          <div className="responsive-examples">
            <h4>📺 ¿Cómo se ve tu sitio en diferentes pantallas?</h4>
            
            <div className="device-previews">
              <div className="device desktop">
                <h5>💻 Desktop (1200px+)</h5>
                <div className="device-screen">
                  <div className="screen-content desktop-layout">
                    <div className="header">Menú horizontal completo</div>
                    <div className="content">
                      <div className="sidebar">Sidebar</div>
                      <div className="main">Contenido principal</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="device tablet">
                <h5>📱 Tablet (768-1199px)</h5>
                <div className="device-screen">
                  <div className="screen-content tablet-layout">
                    <div className="header">Menú adaptado</div>
                    <div className="content stacked">
                      <div className="main">Contenido principal</div>
                      <div className="sidebar">Sidebar abajo</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="device mobile">
                <h5>📞 Móvil (320-767px)</h5>
                <div className="device-screen">
                  <div className="screen-content mobile-layout">
                    <div className="header">☰ Menú hamburguesa</div>
                    <div className="content single-column">
                      <div className="main">Todo en una columna</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mobile-checklist">
            <h4>✅ Lista de verificación móvil</h4>
            <div className="checklist-categories">
              <div className="checklist-category">
                <h5>👆 Navegación</h5>
                <div className="checklist-items">
                  <label className="checklist-item">
                    <input type="checkbox" />
                    <span>Los botones son fáciles de tocar (mínimo 44px)</span>
                  </label>
                  <label className="checklist-item">
                    <input type="checkbox" />
                    <span>El menú se convierte en hamburguesa en móvil</span>
                  </label>
                  <label className="checklist-item">
                    <input type="checkbox" />
                    <span>No hay elementos demasiado juntos</span>
                  </label>
                </div>
              </div>
              
              <div className="checklist-category">
                <h5>📝 Texto</h5>
                <div className="checklist-items">
                  <label className="checklist-item">
                    <input type="checkbox" />
                    <span>El texto se lee bien sin hacer zoom</span>
                  </label>
                  <label className="checklist-item">
                    <input type="checkbox" />
                    <span>Los párrafos no son demasiado largos</span>
                  </label>
                  <label className="checklist-item">
                    <input type="checkbox" />
                    <span>Los títulos se ven jerárquicamente</span>
                  </label>
                </div>
              </div>
              
              <div className="checklist-category">
                <h5>🖼️ Imágenes</h5>
                <div className="checklist-items">
                  <label className="checklist-item">
                    <input type="checkbox" />
                    <span>Las imágenes se redimensionan automáticamente</span>
                  </label>
                  <label className="checklist-item">
                    <input type="checkbox" />
                    <span>No hay scroll horizontal</span>
                  </label>
                  <label className="checklist-item">
                    <input type="checkbox" />
                    <span>Los botones de imagen son táctiles</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </details>

    {/* SEO básico */}
    <details className="content-section">
      <summary>
        <h3>🔍 SEO básico para tu sitio</h3>
      </summary>
      <div className="section-content">
        <div className="seo-explanation">
          <p className="intro-text">
            SEO (Search Engine Optimization) ayuda a que tu sitio aparezca en las búsquedas de Google. Aquí lo básico que puedes hacer en Google Sites.
          </p>
          
          <div className="seo-elements">
            <div className="seo-element">
              <div className="seo-icon">📝</div>
              <h4>Título de la página</h4>
              <p>Cada página debe tener un título descriptivo único</p>
              <div className="seo-example">
                <div className="good-example">
                  <strong>✅ Bueno:</strong> "Ana Martínez - Fotógrafa de Bodas en Madrid"
                </div>
                <div className="bad-example">
                  <strong>❌ Malo:</strong> "Mi sitio web"
                </div>
              </div>
            </div>
            
            <div className="seo-element">
              <div className="seo-icon">📄</div>
              <h4>Descripción de la página</h4>
              <p>Una breve descripción que aparece en los resultados de búsqueda</p>
              <div className="seo-example">
                <div className="good-example">
                  <strong>✅ Bueno:</strong> "Fotógrafa especializada en bodas y eventos. 10 años de experiencia capturando momentos únicos en Madrid y alrededores."
                </div>
              </div>
            </div>
            
            <div className="seo-element">
              <div className="seo-icon">🔗</div>
              <h4>URLs amigables</h4>
              <p>URLs que describen el contenido de la página</p>
              <div className="seo-example">
                <div className="good-example">
                  <strong>✅ Bueno:</strong> misitioweb.com/servicios-fotografia-bodas
                </div>
                <div className="bad-example">
                  <strong>❌ Malo:</strong> misitioweb.com/pagina1
                </div>
              </div>
            </div>
          </div>
          
          <div className="seo-how-to">
            <h4>⚙️ Cómo configurar SEO en Google Sites</h4>
            
            <div className="step-by-step">
              <div className="step">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h4>Configurar página</h4>
                  <p>Haz clic en el menú "..." de cada página y selecciona "Configuración de página"</p>
                </div>
              </div>
              
              <div className="step">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h4>Título y descripción</h4>
                  <p>Completa los campos "Título de página" y "Descripción de página"</p>
                </div>
              </div>
              
              <div className="step">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h4>URL personalizada</h4>
                  <p>Cambia la URL por algo descriptivo</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </details>

    {/* Publicar tu sitio */}
    <details className="content-section">
      <summary>
        <h3>🚀 Publicando tu sitio web</h3>
      </summary>
      <div className="section-content">
        <div className="publishing-process">
          <h4>📤 Proceso de publicación</h4>
          
          <div className="step-by-step">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h4>Revisión final</h4>
                <p>Antes de publicar, haz una última revisión:</p>
                <div className="final-checklist">
                  <label><input type="checkbox" /> Todas las páginas funcionan</label>
                  <label><input type="checkbox" /> No hay errores de ortografía</label>
                  <label><input type="checkbox" /> Las imágenes cargan correctamente</label>
                  <label><input type="checkbox" /> Los enlaces externos funcionan</label>
                  <label><input type="checkbox" /> Se ve bien en móvil</label>
                </div>
              </div>
            </div>
            
            <div className="step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h4>Publicar</h4>
                <p>Haz clic en el botón "Publicar" en la esquina superior derecha</p>
                <div className="publish-options">
                  <div className="option-card">
                    <h5>🔓 Público</h5>
                    <p>Cualquiera puede encontrar y ver tu sitio</p>
                  </div>
                  <div className="option-card">
                    <h5>🔗 Solo con enlace</h5>
                    <p>Solo quienes tengan el enlace pueden ver tu sitio</p>
                  </div>
                  <div className="option-card">
                    <h5>🔒 Privado</h5>
                    <p>Solo tú y las personas que invites pueden verlo</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h4>Obtener enlace</h4>
                <p>Google Sites te dará un enlace como: <code>sites.google.com/view/tu-sitio</code></p>
                <div className="link-options">
                  <h5>💡 Opciones adicionales:</h5>
                  <ul>
                    <li><strong>Dominio personalizado:</strong> Puedes conectar tu propio dominio (ejemplo.com)</li>
                    <li><strong>Compartir:</strong> Puedes enviar el enlace por email o redes sociales</li>
                    <li><strong>Editar después:</strong> Puedes seguir modificando tu sitio después de publicarlo</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </details>

    {/* Ejercicio final */}
    <div className="practical-exercise">
      <h3>🎯 Proyecto final: Sitio web completo</h3>
      <div className="exercise-content">
        <div className="final-project">
          <h4>🏆 ¡Hora de completar tu sitio!</h4>
          
          <div className="project-requirements">
            <h5>📋 Requisitos del proyecto:</h5>
            
            <div className="requirement-categories">
              <div className="requirement-category">
                <h6>🏗️ Estructura</h6>
                <ul>
                  <li>5 páginas mínimo</li>
                  <li>Navegación clara</li>
                  <li>Jerarquía lógica</li>
                </ul>
              </div>
              
              <div className="requirement-category">
                <h6>📝 Contenido</h6>
                <ul>
                  <li>Textos sin errores</li>
                  <li>Imágenes de calidad</li>
                  <li>Información completa</li>
                </ul>
              </div>
              
              <div className="requirement-category">
                <h6>🎨 Diseño</h6>
                <ul>
                  <li>Tema consistente</li>
                  <li>Colores armoniosos</li>
                  <li>Layout organizado</li>
                </ul>
              </div>
              
              <div className="requirement-category">
                <h6>📱 Responsive</h6>
                <ul>
                  <li>Funciona en móvil</li>
                  <li>Navegación táctil</li>
                  <li>Texto legible</li>
                </ul>
              </div>
              
              <div className="requirement-category">
                <h6>🔍 SEO</h6>
                <ul>
                  <li>Títulos descriptivos</li>
                  <li>URLs amigables</li>
                  <li>Descripciones de página</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="project-timeline">
            <h5>⏰ Tiempo sugerido: 2-3 horas</h5>
            
            <div className="timeline-items">
              <div className="timeline-item">
                <div className="timeline-time">30 min</div>
                <div className="timeline-task">Planificar contenido y estructura</div>
              </div>
              <div className="timeline-item">
                <div className="timeline-time">90 min</div>
                <div className="timeline-task">Crear páginas y agregar contenido</div>
              </div>
              <div className="timeline-item">
                <div className="timeline-time">30 min</div>
                <div className="timeline-task">Optimizar y configurar SEO</div>
              </div>
              <div className="timeline-item">
                <div className="timeline-time">30 min</div>
                <div className="timeline-task">Revisar en móvil y publicar</div>
              </div>
            </div>
          </div>
          
          <div className="success-criteria">
            <h5>🎯 Criterios de éxito:</h5>
            <p>Al finalizar, deberías tener un sitio web que:</p>
            <ul>
              <li>Represente profesionalmente tu trabajo o personalidad</li>
              <li>Sea fácil de navegar para cualquier visitante</li>
              <li>Se vea bien en computadora, tablet y móvil</li>
              <li>Aparezca en búsquedas de Google con información relevante</li>
              <li>Puedas mostrar con orgullo a amigos, familia o clientes</li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    {/* Navegación de lección */}
    <div className="lesson-navigation">
      <button className="nav-button secondary">
        ← Lección anterior
      </button>
      <button className="nav-button success">
        ¡Completar módulo! 🎉
      </button>
    </div>
  </div>
)

// Componentes de lecciones individuales
const FundamentosLesson = () => (
  <div className="lesson-wrapper">
    <div className="lesson-header">
      <h2>🏛️ Lección 1: Fundamentos de sitios web</h2>
      <div className="lesson-meta">
        <span className="duration">⏱️ 45 minutos</span>
        <span className="level">📊 Nivel: Principiante</span>
      </div>
    </div>

    {/* ¿Qué es un sitio web? */}
    <details className="content-section" open>
      <summary>
        <h3>🌍 ¿Qué es un sitio web?</h3>
      </summary>
      <div className="section-content">
        <div className="concept-explanation">
          <p className="intro-text">
            Un sitio web es como una <strong>casa digital</strong> en internet. Así como una casa tiene habitaciones con diferentes propósitos, un sitio web tiene páginas con diferentes contenidos.
          </p>
          
          <div className="analogy-box">
            <h4>🏠 Analogía: Tu sitio web es como una casa</h4>
            <div className="analogy-comparison">
              <div className="comparison-item">
                <div className="house-part">🚪 Puerta de entrada</div>
                <div className="arrow">→</div>
                <div className="web-part">Página de inicio (Homepage)</div>
              </div>
              <div className="comparison-item">
                <div className="house-part">📋 Directorio/plano</div>
                <div className="arrow">→</div>
                <div className="web-part">Menú de navegación</div>
              </div>
              <div className="comparison-item">
                <div className="house-part">🛏️ Habitaciones</div>
                <div className="arrow">→</div>
                <div className="web-part">Páginas internas</div>
              </div>
              <div className="comparison-item">
                <div className="house-part">📮 Dirección postal</div>
                <div className="arrow">→</div>
                <div className="web-part">Dominio (URL)</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </details>

    {/* Componentes básicos */}
    <details className="content-section">
      <summary>
        <h3>🧩 Componentes básicos de un sitio web</h3>
      </summary>
      <div className="section-content">
        <div className="components-grid">
          <div className="component-card">
            <div className="component-icon">📄</div>
            <h4>Páginas</h4>
            <p>Cada "pantalla" de contenido en tu sitio. Como las páginas de un libro.</p>
            <div className="component-examples">
              <span>Inicio</span>
              <span>Acerca de</span>
              <span>Contacto</span>
            </div>
          </div>
          
          <div className="component-card">
            <div className="component-icon">🧭</div>
            <h4>Navegación</h4>
            <p>El "mapa" que ayuda a los visitantes a moverse por tu sitio.</p>
            <div className="component-examples">
              <span>Menú principal</span>
              <span>Enlaces</span>
              <span>Botones</span>
            </div>
          </div>
          
          <div className="component-card">
            <div className="component-icon">📝</div>
            <h4>Contenido</h4>
            <p>La información que quieres compartir: texto, imágenes, videos.</p>
            <div className="component-examples">
              <span>Textos</span>
              <span>Imágenes</span>
              <span>Videos</span>
            </div>
          </div>
          
          <div className="component-card">
            <div className="component-icon">🎨</div>
            <h4>Diseño</h4>
            <p>Cómo se ve tu sitio: colores, fuentes, distribución.</p>
            <div className="component-examples">
              <span>Colores</span>
              <span>Tipografías</span>
              <span>Layout</span>
            </div>
          </div>
        </div>
      </div>
    </details>

    {/* Tipos de sitios web */}
    <details className="content-section">
      <summary>
        <h3>🎯 Tipos de sitios web que puedes crear</h3>
      </summary>
      <div className="section-content">
        <div className="website-types">
          <div className="type-category">
            <h4>🏢 Sitios Corporativos</h4>
            <ul>
              <li><strong>Empresa:</strong> Mostrar servicios y contacto</li>
              <li><strong>Portfolio:</strong> Exhibir tu trabajo creativo</li>
              <li><strong>Currículum:</strong> Tu perfil profesional online</li>
            </ul>
          </div>
          
          <div className="type-category">
            <h4>🎓 Sitios Educativos</h4>
            <ul>
              <li><strong>Blog personal:</strong> Compartir conocimientos</li>
              <li><strong>Curso online:</strong> Enseñar habilidades</li>
              <li><strong>Documentación:</strong> Guías y tutoriales</li>
            </ul>
          </div>
          
          <div className="type-category">
            <h4>🎉 Sitios de Eventos</h4>
            <ul>
              <li><strong>Boda:</strong> Información para invitados</li>
              <li><strong>Conferencia:</strong> Programa y registro</li>
              <li><strong>Celebración:</strong> Detalles del evento</li>
            </ul>
          </div>
        </div>
      </div>
    </details>

    {/* ¿Por qué Google Sites? */}
    <details className="content-section">
      <summary>
        <h3>❓ ¿Por qué empezar con Google Sites?</h3>
      </summary>
      <div className="section-content">
        <div className="benefits-comparison">
          <div className="benefits-grid">
            <div className="benefit-card pros">
              <h4>✅ Ventajas de Google Sites</h4>
              <ul>
                <li><strong>Gratis y fácil:</strong> No necesitas saber programar</li>
                <li><strong>Hosting incluido:</strong> Tu sitio está en línea automáticamente</li>
                <li><strong>Responsive:</strong> Se ve bien en móviles y tablets</li>
                <li><strong>Integración:</strong> Conecta con Gmail, Drive, etc.</li>
                <li><strong>Colaborativo:</strong> Varias personas pueden editar</li>
              </ul>
            </div>
            
            <div className="benefit-card learning">
              <h4>🎓 Lo que aprenderás</h4>
              <ul>
                <li><strong>Estructura web:</strong> Cómo organizar información</li>
                <li><strong>Navegación:</strong> Crear menús intuitivos</li>
                <li><strong>Diseño básico:</strong> Principios de layout</li>
                <li><strong>Contenido:</strong> Escribir para web</li>
                <li><strong>UX básica:</strong> Experiencia del usuario</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </details>

    {/* Ejercicio práctico */}
    <div className="practical-exercise">
      <h3>💡 Ejercicio: Planifica tu primer sitio</h3>
      <div className="exercise-content">
        <p><strong>Antes de crear, vamos a planificar.</strong> Responde estas preguntas:</p>
        
        <div className="exercise-questions">
          <div className="question-box">
            <h4>1. ¿Cuál es el objetivo de tu sitio?</h4>
            <div className="options">
              <label><input type="radio" name="objetivo" /> Mostrar mi trabajo (Portfolio)</label>
              <label><input type="radio" name="objetivo" /> Información de mi negocio</label>
              <label><input type="radio" name="objetivo" /> Blog personal</label>
              <label><input type="radio" name="objetivo" /> Evento especial</label>
            </div>
          </div>
          
          <div className="question-box">
            <h4>2. ¿Quién visitará tu sitio?</h4>
            <div className="options">
              <label><input type="radio" name="audiencia" /> Clientes potenciales</label>
              <label><input type="radio" name="audiencia" /> Empleadores</label>
              <label><input type="radio" name="audiencia" /> Amigos y familia</label>
              <label><input type="radio" name="audiencia" /> Estudiantes</label>
            </div>
          </div>
          
          <div className="question-box">
            <h4>3. ¿Qué páginas necesitas?</h4>
            <div className="options checkboxes">
              <label><input type="checkbox" /> Inicio</label>
              <label><input type="checkbox" /> Acerca de mí</label>
              <label><input type="checkbox" /> Servicios/Productos</label>
              <label><input type="checkbox" /> Portfolio/Galería</label>
              <label><input type="checkbox" /> Blog/Noticias</label>
              <label><input type="checkbox" /> Contacto</label>
            </div>
          </div>
        </div>
        
        <div className="exercise-note">
          <strong>💡 Consejo:</strong> Empieza simple. Es mejor tener 3 páginas bien hechas que 10 páginas vacías.
        </div>
      </div>
    </div>
  </div>
)

const PrimeraPaginaLesson = () => (
  <div className="lesson-wrapper">
    <div className="lesson-header">
      <h2>🚀 Lección 2: Tu primera página en Google Sites</h2>
      <div className="lesson-meta">
        <span className="duration">⏱️ 60 minutos</span>
        <span className="level">📊 Nivel: Principiante</span>
      </div>
    </div>

    {/* Acceder a Google Sites */}
    <details className="content-section" open>
      <summary>
        <h3>🌐 Accediendo a Google Sites</h3>
      </summary>
      <div className="section-content">
        <div className="step-by-step">
          <div className="step">
            <div className="step-number">1</div>
            <div className="step-content">
              <h4>Ir a Google Sites</h4>
              <p>Abre tu navegador y ve a <strong>sites.google.com</strong></p>
              <div className="tip-box">
                <strong>💡 Tip:</strong> Asegúrate de estar logueado en tu cuenta de Google
              </div>
            </div>
          </div>
          
          <div className="step">
            <div className="step-number">2</div>
            <div className="step-content">
              <h4>Crear sitio nuevo</h4>
              <p>Haz clic en el botón <strong>"+"</strong> o "Crear nuevo sitio"</p>
              <div className="visual-guide">
                <div className="mockup-button">+ Crear nuevo sitio</div>
              </div>
            </div>
          </div>
          
          <div className="step">
            <div className="step-number">3</div>
            <div className="step-content">
              <h4>Elegir plantilla</h4>
              <p>Para esta lección, selecciona <strong>"Sitio en blanco"</strong></p>
              <div className="template-options">
                <div className="template selected">📄 Sitio en blanco</div>
                <div className="template">🏢 Empresa</div>
                <div className="template">🎨 Portfolio</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </details>

    {/* Interfaz de Google Sites */}
    <details className="content-section">
      <summary>
        <h3>🎛️ Conociendo la interfaz</h3>
      </summary>
      <div className="section-content">
        <div className="interface-explanation">
          <div className="interface-mockup">
            <div className="mockup-header">
              <span className="mockup-title">Mi primer sitio - Google Sites</span>
              <div className="mockup-buttons">
                <button>Vista previa</button>
                <button>Publicar</button>
              </div>
            </div>
            
            <div className="mockup-body">
              <div className="mockup-sidebar">
                <div className="tool-section">📄 Páginas</div>
                <div className="tool-section">🧩 Insertar</div>
                <div className="tool-section">🎨 Temas</div>
              </div>
              
              <div className="mockup-canvas">
                <div className="mockup-page">
                  <div className="page-title">Título de tu página</div>
                  <div className="page-content">Contenido aquí...</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="interface-legend">
            <h4>🔍 Elementos clave de la interfaz:</h4>
            <div className="legend-grid">
              <div className="legend-item">
                <div className="legend-icon">📄</div>
                <div className="legend-content">
                  <h5>Panel de Páginas</h5>
                  <p>Crea y organiza las páginas de tu sitio</p>
                </div>
              </div>
              
              <div className="legend-item">
                <div className="legend-icon">🧩</div>
                <div className="legend-content">
                  <h5>Panel de Insertar</h5>
                  <p>Agrega texto, imágenes, videos y más</p>
                </div>
              </div>
              
              <div className="legend-item">
                <div className="legend-icon">🎨</div>
                <div className="legend-content">
                  <h5>Panel de Temas</h5>
                  <p>Cambia el diseño y colores de tu sitio</p>
                </div>
              </div>
              
              <div className="legend-item">
                <div className="legend-icon">👁️</div>
                <div className="legend-content">
                  <h5>Vista Previa</h5>
                  <p>Ve cómo se verá tu sitio para los visitantes</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </details>

    {/* Crear tu primera página */}
    <details className="content-section">
      <summary>
        <h3>✨ Creando tu primera página</h3>
      </summary>
      <div className="section-content">
        <div className="creation-process">
          <h4>📝 Vamos a crear una página "Acerca de mí"</h4>
          
          <div className="step-by-step">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h4>Título del sitio</h4>
                <p>Haz clic donde dice "Título de tu página" y escribe tu nombre o el nombre de tu sitio</p>
                <div className="example-box">
                  <strong>Ejemplo:</strong> "María González - Diseñadora Gráfica"
                </div>
              </div>
            </div>
            
            <div className="step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h4>Agregar contenido</h4>
                <p>Haz clic en el área de contenido y selecciona "Cuadro de texto"</p>
                <div className="content-structure">
                  <h5>📋 Estructura sugerida:</h5>
                  <ul>
                    <li><strong>Introducción:</strong> Quién eres en 2-3 líneas</li>
                    <li><strong>Lo que haces:</strong> Tu profesión o pasión</li>
                    <li><strong>Experiencia:</strong> Algunos logros o proyectos</li>
                    <li><strong>Contacto:</strong> Cómo pueden contactarte</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h4>Agregar una imagen</h4>
                <p>En el panel "Insertar", selecciona "Imagen" y sube una foto tuya o relacionada con tu trabajo</p>
                <div className="image-tips">
                  <h5>💡 Tips para imágenes:</h5>
                  <ul>
                    <li>Usa imágenes de buena calidad (no pixeladas)</li>
                    <li>Prefiere formato horizontal para banners</li>
                    <li>Asegúrate de tener derechos sobre la imagen</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </details>

    {/* Ejercicio práctico */}
    <div className="practical-exercise">
      <h3>🎯 Ejercicio práctico: Tu página de inicio</h3>
      <div className="exercise-content">
        <div className="exercise-challenge">
          <h4>🚀 Desafío: Crea tu página de inicio en 30 minutos</h4>
          
          <div className="checklist">
            <h5>✅ Lista de verificación:</h5>
            <div className="checklist-items">
              <label className="checklist-item">
                <input type="checkbox" />
                <span>Título atractivo que diga quién eres</span>
              </label>
              <label className="checklist-item">
                <input type="checkbox" />
                <span>Una foto tuya o imagen representativa</span>
              </label>
              <label className="checklist-item">
                <input type="checkbox" />
                <span>Texto de introducción (50-100 palabras)</span>
              </label>
              <label className="checklist-item">
                <input type="checkbox" />
                <span>Información sobre lo que haces</span>
              </label>
              <label className="checklist-item">
                <input type="checkbox" />
                <span>Forma de contactarte</span>
              </label>
              <label className="checklist-item">
                <input type="checkbox" />
                <span>Vista previa para verificar que se vea bien</span>
              </label>
            </div>
          </div>
          
          <div className="example-content">
            <h5>📝 Ejemplo de contenido:</h5>
            <div className="content-example">
              <h6>Título:</h6>
              <p><strong>"Ana Martínez - Fotógrafa Profesional"</strong></p>
              
              <h6>Introducción:</h6>
              <p>"Hola, soy Ana, una fotógrafa especializada en retratos y eventos. Me apasiona capturar momentos únicos y crear recuerdos que duran para siempre."</p>
              
              <h6>Servicios:</h6>
              <p>"Ofrezco sesiones de retratos, fotografía de bodas, eventos corporativos y sesiones familiares."</p>
              
              <h6>Contacto:</h6>
              <p>"Escríbeme a ana@fotografias.com o llámame al 555-0123"</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
)

const EstructuraContenidoLesson = () => (
  <div className="lesson-wrapper">
    <div className="lesson-header">
      <h2>🏗️ Lección 3: Estructuración del contenido</h2>
      <div className="lesson-meta">
        <span className="duration">⏱️ 75 minutos</span>
        <span className="level">📊 Nivel: Intermedio</span>
      </div>
    </div>

    {/* Arquitectura de información */}
    <details className="content-section" open>
      <summary>
        <h3>📐 Arquitectura de información</h3>
      </summary>
      <div className="section-content">
        <div className="architecture-explanation">
          <p className="intro-text">
            La <strong>arquitectura de información</strong> es cómo organizas y estructuras el contenido de tu sitio web. Es como crear el plano de una casa antes de construirla.
          </p>
          
          <div className="site-structure-example">
            <h4>🌳 Ejemplo: Estructura típica de un sitio web</h4>
            <div className="tree-structure">
              <div className="tree-level level-0">
                <div className="tree-node root">🏠 Inicio</div>
              </div>
              
              <div className="tree-level level-1">
                <div className="tree-node">👤 Acerca de</div>
                <div className="tree-node">💼 Servicios</div>
                <div className="tree-node">📁 Portfolio</div>
                <div className="tree-node">📝 Blog</div>
                <div className="tree-node">📞 Contacto</div>
              </div>
              
              <div className="tree-level level-2">
                <div className="tree-subnode">→ Mi historia</div>
                <div className="tree-subnode">→ Diseño web</div>
                <div className="tree-subnode">→ Proyecto 1</div>
                <div className="tree-subnode">→ Artículo reciente</div>
                <div className="tree-subnode">→ Formulario</div>
              </div>
              
              <div className="tree-level level-2">
                <div className="tree-subnode">→ Experiencia</div>
                <div className="tree-subnode">→ Consultoría</div>
                <div className="tree-subnode">→ Proyecto 2</div>
                <div className="tree-subnode">→ Archivo</div>
                <div className="tree-subnode">→ Ubicación</div>
              </div>
            </div>
          </div>
          
          <div className="structure-principles">
            <h4>📋 Principios de buena estructura:</h4>
            <div className="principles-grid">
              <div className="principle">
                <div className="principle-icon">🎯</div>
                <h5>Claridad</h5>
                <p>Los visitantes deben entender inmediatamente dónde están y cómo navegar</p>
              </div>
              
              <div className="principle">
                <div className="principle-icon">🔢</div>
                <h5>Regla del 7±2</h5>
                <p>No pongas más de 7 elementos en tu menú principal</p>
              </div>
              
              <div className="principle">
                <div className="principle-icon">🏃</div>
                <h5>3 clics máximo</h5>
                <p>Los usuarios deben encontrar cualquier información en máximo 3 clics</p>
              </div>
              
              <div className="principle">
                <div className="principle-icon">🏠</div>
                <h5>Ruta de regreso</h5>
                <p>Siempre debe ser fácil volver al inicio o la página anterior</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </details>

    {/* Creando múltiples páginas */}
    <details className="content-section">
      <summary>
        <h3>📄 Creando múltiples páginas</h3>
      </summary>
      <div className="section-content">
        <div className="pages-creation">
          <h4>➕ Cómo agregar páginas en Google Sites</h4>
          
          <div className="step-by-step">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h4>Acceder al panel de páginas</h4>
                <p>En el panel izquierdo, haz clic en "Páginas" (icono 📄)</p>
              </div>
            </div>
            
            <div className="step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h4>Agregar nueva página</h4>
                <p>Haz clic en el icono "+" al lado de "Páginas"</p>
                <div className="page-options">
                  <div className="option">📄 Página nueva</div>
                  <div className="option">📁 Subpágina</div>
                  <div className="option">🔗 Enlace externo</div>
                </div>
              </div>
            </div>
            
            <div className="step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h4>Nombrar la página</h4>
                <p>Dale un nombre descriptivo y claro</p>
                <div className="naming-examples">
                  <div className="good-names">
                    <h5>✅ Buenos nombres:</h5>
                    <ul>
                      <li>"Acerca de mí"</li>
                      <li>"Mis servicios"</li>
                      <li>"Portfolio"</li>
                      <li>"Contacto"</li>
                    </ul>
                  </div>
                  
                  <div className="bad-names">
                    <h5>❌ Evita nombres como:</h5>
                    <ul>
                      <li>"Página 1"</li>
                      <li>"Nueva página"</li>
                      <li>"Stuff"</li>
                      <li>"Info"</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </details>

    {/* Menú de navegación */}
    <details className="content-section">
      <summary>
        <h3>🧭 Diseñando el menú de navegación</h3>
      </summary>
      <div className="section-content">
        <div className="navigation-design">
          <p>Un buen menú de navegación es como las señales de tráfico: debe ser claro, visible y fácil de seguir.</p>
          
          <div className="menu-types">
            <h4>🎨 Tipos de menú en Google Sites</h4>
            
            <div className="menu-examples">
              <div className="menu-type">
                <h5>📊 Menú horizontal (recomendado)</h5>
                <div className="menu-mockup horizontal">
                  <div className="menu-item">Inicio</div>
                  <div className="menu-item">Acerca</div>
                  <div className="menu-item">Servicios</div>
                  <div className="menu-item">Portfolio</div>
                  <div className="menu-item">Contacto</div>
                </div>
                <p><strong>Ventajas:</strong> Estándar, familiar para usuarios, funciona en móviles</p>
              </div>
              
              <div className="menu-type">
                <h5>📋 Menú lateral</h5>
                <div className="menu-mockup vertical">
                  <div className="menu-item">📄 Inicio</div>
                  <div className="menu-item">👤 Acerca</div>
                  <div className="menu-item">💼 Servicios</div>
                  <div className="menu-item">📁 Portfolio</div>
                  <div className="menu-item">📞 Contacto</div>
                </div>
                <p><strong>Ventajas:</strong> Más espacio, puede incluir iconos</p>
              </div>
            </div>
          </div>
          
          <div className="menu-best-practices">
            <h4>💡 Mejores prácticas para menús</h4>
            <div className="practices-grid">
              <div className="practice-card">
                <h5>📝 Nombres claros</h5>
                <p>Usa palabras que tu audiencia entienda inmediatamente</p>
                <div className="practice-example">
                  <span className="good">✅ "Mis servicios"</span><br/>
                  <span className="bad">❌ "Lo que hago"</span>
                </div>
              </div>
              
              <div className="practice-card">
                <h5>🔢 Orden lógico</h5>
                <p>Organiza de lo más importante a lo menos importante</p>
                <div className="practice-example">
                  <span className="order">1. Inicio → 2. Servicios → 3. Acerca → 4. Contacto</span>
                </div>
              </div>
              
              <div className="practice-card">
                <h5>📱 Responsivo</h5>
                <p>Verifica que funcione bien en móviles</p>
                <div className="practice-example">
                  <span className="tip">💡 Usa la vista previa móvil de Google Sites</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </details>

    {/* Ejercicio práctico */}
    <div className="practical-exercise">
      <h3>🎯 Ejercicio: Estructura tu sitio completo</h3>
      <div className="exercise-content">
        <div className="exercise-challenge">
          <h4>🏗️ Desafío: Crea una estructura de 5 páginas</h4>
          
          <div className="structure-template">
            <h5>📋 Plantilla sugerida:</h5>
            
            <div className="page-templates">
              <div className="page-template">
                <h6>🏠 Página de Inicio</h6>
                <ul>
                  <li>Título atractivo</li>
                  <li>Breve introducción (2-3 líneas)</li>
                  <li>Imagen principal</li>
                  <li>Llamada a la acción</li>
                </ul>
              </div>
              
              <div className="page-template">
                <h6>👤 Acerca de Mí</h6>
                <ul>
                  <li>Tu historia personal/profesional</li>
                  <li>Foto personal</li>
                  <li>Habilidades o experiencia</li>
                  <li>Valores o filosofía</li>
                </ul>
              </div>
              
              <div className="page-template">
                <h6>💼 Servicios/Trabajo</h6>
                <ul>
                  <li>Lista de servicios que ofreces</li>
                  <li>Descripción de cada servicio</li>
                  <li>Precios (opcional)</li>
                  <li>Ejemplos o testimonios</li>
                </ul>
              </div>
              
              <div className="page-template">
                <h6>📁 Portfolio/Galería</h6>
                <ul>
                  <li>Ejemplos de tu trabajo</li>
                  <li>Imágenes de calidad</li>
                  <li>Descripciones breves</li>
                  <li>Enlaces a proyectos</li>
                </ul>
              </div>
              
              <div className="page-template">
                <h6>📞 Contacto</h6>
                <ul>
                  <li>Formulario de contacto</li>
                  <li>Email y teléfono</li>
                  <li>Ubicación (si aplica)</li>
                  <li>Redes sociales</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="exercise-checklist">
            <h5>✅ Verificación final:</h5>
            <div className="checklist-items">
              <label className="checklist-item">
                <input type="checkbox" />
                <span>Todas las páginas tienen contenido relevante</span>
              </label>
              <label className="checklist-item">
                <input type="checkbox" />
                <span>El menú de navegación es claro y funciona</span>
              </label>
              <label className="checklist-item">
                <input type="checkbox" />
                <span>Se puede navegar fácilmente entre páginas</span>
              </label>
              <label className="checklist-item">
                <input type="checkbox" />
                <span>El contenido está organizado lógicamente</span>
              </label>
              <label className="checklist-item">
                <input type="checkbox" />
                <span>Vista previa en móvil se ve bien</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
)

const OptimizacionLesson = () => (
  <div className="lesson-wrapper">
    <div className="lesson-header">
      <h2>📱 Lección 4: Optimización y publicación</h2>
      <div className="lesson-meta">
        <span className="duration">⏱️ 45 minutos</span>
        <span className="level">📊 Nivel: Intermedio</span>
      </div>
    </div>

    {/* Optimización para móviles */}
    <details className="content-section" open>
      <summary>
        <h3>📱 Optimización para dispositivos móviles</h3>
      </summary>
      <div className="section-content">
        <div className="mobile-optimization">
          <p className="intro-text">
            Más del 60% de las visitas web son desde móviles. Tu sitio DEBE verse bien en teléfonos y tablets.
          </p>
          
          <div className="responsive-examples">
            <h4>📺 ¿Cómo se ve tu sitio en diferentes pantallas?</h4>
            
            <div className="device-previews">
              <div className="device desktop">
                <h5>💻 Desktop (1200px+)</h5>
                <div className="device-screen">
                  <div className="screen-content desktop-layout">
                    <div className="header">Menú horizontal completo</div>
                    <div className="content">
                      <div className="sidebar">Sidebar</div>
                      <div className="main">Contenido principal</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="device tablet">
                <h5>📱 Tablet (768-1199px)</h5>
                <div className="device-screen">
                  <div className="screen-content tablet-layout">
                    <div className="header">Menú adaptado</div>
                    <div className="content stacked">
                      <div className="main">Contenido principal</div>
                      <div className="sidebar">Sidebar abajo</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="device mobile">
                <h5>📞 Móvil (320-767px)</h5>
                <div className="device-screen">
                  <div className="screen-content mobile-layout">
                    <div className="header">☰ Menú hamburguesa</div>
                    <div className="content single-column">
                      <div className="main">Todo en una columna</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mobile-checklist">
            <h4>✅ Lista de verificación móvil</h4>
            <div className="checklist-categories">
              <div className="checklist-category">
                <h5>👆 Navegación</h5>
                <div className="checklist-items">
                  <label className="checklist-item">
                    <input type="checkbox" />
                    <span>Los botones son fáciles de tocar (mínimo 44px)</span>
                  </label>
                  <label className="checklist-item">
                    <input type="checkbox" />
                    <span>El menú se convierte en hamburguesa en móvil</span>
                  </label>
                  <label className="checklist-item">
                    <input type="checkbox" />
                    <span>No hay elementos demasiado juntos</span>
                  </label>
                </div>
              </div>
              
              <div className="checklist-category">
                <h5>📝 Texto</h5>
                <div className="checklist-items">
                  <label className="checklist-item">
                    <input type="checkbox" />
                    <span>El texto se lee bien sin hacer zoom</span>
                  </label>
                  <label className="checklist-item">
                    <input type="checkbox" />
                    <span>Los párrafos no son demasiado largos</span>
                  </label>
                  <label className="checklist-item">
                    <input type="checkbox" />
                    <span>Los títulos se ven jerárquicamente</span>
                  </label>
                </div>
              </div>
              
              <div className="checklist-category">
                <h5>🖼️ Imágenes</h5>
                <div className="checklist-items">
                  <label className="checklist-item">
                    <input type="checkbox" />
                    <span>Las imágenes se redimensionan automáticamente</span>
                  </label>
                  <label className="checklist-item">
                    <input type="checkbox" />
                    <span>No hay scroll horizontal</span>
                  </label>
                  <label className="checklist-item">
                    <input type="checkbox" />
                    <span>Los botones de imagen son táctiles</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </details>

    {/* SEO básico */}
    <details className="content-section">
      <summary>
        <h3>🔍 SEO básico para tu sitio</h3>
      </summary>
      <div className="section-content">
        <div className="seo-explanation">
          <p className="intro-text">
            SEO (Search Engine Optimization) ayuda a que tu sitio aparezca en las búsquedas de Google. Aquí lo básico que puedes hacer en Google Sites.
          </p>
          
          <div className="seo-elements">
            <div className="seo-element">
              <div className="seo-icon">📝</div>
              <h4>Título de la página</h4>
              <p>Cada página debe tener un título descriptivo único</p>
              <div className="seo-example">
                <div className="good-example">
                  <strong>✅ Bueno:</strong> "Ana Martínez - Fotógrafa de Bodas en Madrid"
                </div>
                <div className="bad-example">
                  <strong>❌ Malo:</strong> "Mi sitio web"
                </div>
              </div>
            </div>
            
            <div className="seo-element">
              <div className="seo-icon">📄</div>
              <h4>Descripción de la página</h4>
              <p>Una breve descripción que aparece en los resultados de búsqueda</p>
              <div className="seo-example">
                <div className="good-example">
                  <strong>✅ Bueno:</strong> "Fotógrafa especializada en bodas y eventos. 10 años de experiencia capturando momentos únicos en Madrid y alrededores."
                </div>
              </div>
            </div>
            
            <div className="seo-element">
              <div className="seo-icon">🔗</div>
              <h4>URLs amigables</h4>
              <p>URLs que describen el contenido de la página</p>
              <div className="seo-example">
                <div className="good-example">
                  <strong>✅ Bueno:</strong> misitioweb.com/servicios-fotografia-bodas
                </div>
                <div className="bad-example">
                  <strong>❌ Malo:</strong> misitioweb.com/pagina1
                </div>
              </div>
            </div>
          </div>
          
          <div className="seo-how-to">
            <h4>⚙️ Cómo configurar SEO en Google Sites</h4>
            
            <div className="step-by-step">
              <div className="step">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h4>Configurar página</h4>
                  <p>Haz clic en el menú "..." de cada página y selecciona "Configuración de página"</p>
                </div>
              </div>
              
              <div className="step">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h4>Título y descripción</h4>
                  <p>Completa los campos "Título de página" y "Descripción de página"</p>
                </div>
              </div>
              
              <div className="step">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h4>URL personalizada</h4>
                  <p>Cambia la URL por algo descriptivo</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </details>

    {/* Publicar tu sitio */}
    <details className="content-section">
      <summary>
        <h3>🚀 Publicando tu sitio web</h3>
      </summary>
      <div className="section-content">
        <div className="publishing-process">
          <h4>📤 Proceso de publicación</h4>
          
          <div className="step-by-step">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h4>Revisión final</h4>
                <p>Antes de publicar, haz una última revisión:</p>
                <div className="final-checklist">
                  <label><input type="checkbox" /> Todas las páginas funcionan</label>
                  <label><input type="checkbox" /> No hay errores de ortografía</label>
                  <label><input type="checkbox" /> Las imágenes cargan correctamente</label>
                  <label><input type="checkbox" /> Los enlaces externos funcionan</label>
                  <label><input type="checkbox" /> Se ve bien en móvil</label>
                </div>
              </div>
            </div>
            
            <div className="step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h4>Publicar</h4>
                <p>Haz clic en el botón "Publicar" en la esquina superior derecha</p>
                <div className="publish-options">
                  <div className="option-card">
                    <h5>🔓 Público</h5>
                    <p>Cualquiera puede encontrar y ver tu sitio</p>
                  </div>
                  <div className="option-card">
                    <h5>🔗 Solo con enlace</h5>
                    <p>Solo quienes tengan el enlace pueden ver tu sitio</p>
                  </div>
                  <div className="option-card">
                    <h5>🔒 Privado</h5>
                    <p>Solo tú y las personas que invites pueden verlo</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h4>Obtener enlace</h4>
                <p>Google Sites te dará un enlace como: <code>sites.google.com/view/tu-sitio</code></p>
                <div className="link-options">
                  <h5>💡 Opciones adicionales:</h5>
                  <ul>
                    <li><strong>Dominio personalizado:</strong> Puedes conectar tu propio dominio (ejemplo.com)</li>
                    <li><strong>Compartir:</strong> Puedes enviar el enlace por email o redes sociales</li>
                    <li><strong>Editar después:</strong> Puedes seguir modificando tu sitio después de publicarlo</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </details>

    {/* Ejercicio final */}
    <div className="practical-exercise">
      <h3>🎯 Proyecto final: Sitio web completo</h3>
      <div className="exercise-content">
        <div className="final-project">
          <h4>🏆 ¡Hora de completar tu sitio!</h4>
          
          <div className="project-requirements">
            <h5>📋 Requisitos del proyecto:</h5>
            
            <div className="requirement-categories">
              <div className="requirement-category">
                <h6>🏗️ Estructura</h6>
                <ul>
                  <li>5 páginas mínimo</li>
                  <li>Navegación clara</li>
                  <li>Jerarquía lógica</li>
                </ul>
              </div>
              
              <div className="requirement-category">
                <h6>📝 Contenido</h6>
                <ul>
                  <li>Textos bien escritos</li>
                  <li>Imágenes de calidad</li>
                  <li>Información de contacto</li>
                </ul>
              </div>
              
              <div className="requirement-category">
                <h6>📱 Optimización</h6>
                <ul>
                  <li>Funciona en móvil</li>
                  <li>Títulos SEO</li>
                  <li>Velocidad de carga</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="final-checklist">
            <h5>🎯 Lista final de verificación:</h5>
            <div className="checklist-items">
              <label className="checklist-item">
                <input type="checkbox" />
                <span>Sitio publicado y accesible</span>
              </label>
              <label className="checklist-item">
                <input type="checkbox" />
                <span>Navegación funciona perfectamente</span>
              </label>
              <label className="checklist-item">
                <input type="checkbox" />
                <span>Se ve bien en móvil y desktop</span>
              </label>
              <label className="checklist-item">
                <input type="checkbox" />
                <span>Contenido completo y profesional</span>
              </label>
              <label className="checklist-item">
                <input type="checkbox" />
                <span>Enlaces y formularios funcionan</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
)

export default ModuloGoogleSites