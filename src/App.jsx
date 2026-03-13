import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight } from 'lucide-react';

// Imports de tus componentes
import { Slide1 } from './slides/Slide1';
import { Slide3_3 } from './slides/Slide3_3';
import { Slide4 } from './slides/Slide4';
import { Slide5 } from './slides/Slide5';
import { Slide6 } from './slides/Slide6';
import { SlideTelemetriaPopUp } from './slides/SlideTelemetriaPopUp';
import { SlideRayosX } from './slides/SlideRayosX';
import { Quiz } from './slides/Quiz';
import { useScorm } from './hooks/useScorm';

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [quizPassed, setQuizPassed] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { sendProgress } = useScorm();

  // Definimos courseData adentro para que reconozca setQuizPassed
  const courseData = [
    { id: 0, title: "Introducción", component: <Slide1 /> },
    { id: 1, title: "Futuro del campo", component: <Slide3_3 /> },
    { id: 2, title: "Pilares de la agricultura", component: <Slide5 /> },
    { id: 3, title: "Tecnologías Clave", component: <SlideTelemetriaPopUp /> },
    { id: 4, title: "Dashboard de Datos", component: <SlideRayosX /> },
   
   
    { id: 5, title: "Metrica esencial", component: <Slide4 /> },
    { id: 6, title: "Mapa de prescripción", component: <Slide6 /> },
   
    { id: 7, title: "Examen Final", component: <Quiz onPass={() => setQuizPassed(true)} /> }
  ];

  const isLastSlide = currentSlide === courseData.length - 1;

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setIsMenuOpen(false);
  };

  return (
    <div className="container-fluid vh-100 p-0 overflow-hidden d-flex bg-light">
      
      {/* --- BOTÓN TOGGLE MENÚ --- */}
      <button 
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className="btn btn-agro position-absolute top-0 start-0 m-3 shadow"
        style={{ width: '50px', height: '50px', borderRadius: '12px', zIndex: 1100 }}
      >
        {isMenuOpen ? <X /> : <Menu />}
      </button>

      {/* --- MENÚ LATERAL --- */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            className="bg-white shadow-lg position-absolute top-0 start-0 vh-100 border-end"
            style={{ width: '300px', paddingTop: '80px', zIndex: 1050 }}
          >
            <div className="p-4">
              <h5 className="text-agro-green fw-bold mb-4">Contenido</h5>
              <div className="list-group list-group-flush">
                {courseData.map((item, index) => (
                  <button
                    key={item.id}
                    onClick={() => goToSlide(index)}
                    className={`list-group-item list-group-item-action border-0 rounded-3 mb-2 d-flex align-items-center ${currentSlide === index ? 'bg-success text-white' : ''}`}
                  >
                    <small className="me-2">{index + 1}.</small>
                    {item.title}
                    {currentSlide === index && <ChevronRight size={16} className="ms-auto" />}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- CONTENIDO PRINCIPAL (Card Gigante) --- */}
      <div className="flex-grow-1 d-flex align-items-center justify-content-center p-3 p-md-5">
        <div 
          className="card shadow-lg border-0 d-flex flex-column" 
          style={{ 
            width: '100%', 
            maxWidth: '1200px', 
            height: '90vh', // Ocupa casi todo el alto de la pantalla
            borderRadius: '24px',
            overflow: 'hidden'
          }}
        >
          {/* Área de los Slides */}
          <div className="flex-grow-1 position-relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="h-100 w-100"
              >
                {courseData[currentSlide].component}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Barra de Navegación Inferior Integrada */}
          <div className="bg-white p-4 border-top d-flex align-items-center justify-content-between">
            
            <button 
              className="btn btn-outline-secondary rounded-pill px-4 fw-bold"
              onClick={() => setCurrentSlide(currentSlide - 1)}
              disabled={currentSlide === 0}
            >
              Anterior
            </button>

            {/* Barra de progreso central */}
            <div className="flex-grow-1 mx-4 d-none d-md-block text-center">
              <div className="progress mb-1" style={{ height: '6px' }}>
                <div 
                  className="progress-bar bg-success" 
                  style={{ 
                    width: `${((currentSlide + 1) / courseData.length) * 100}%`,
                    transition: 'width 0.5s ease'
                  }}
                ></div>
              </div>
              <small className="text-muted fw-bold">
                Progreso: {Math.round(((currentSlide + 1) / courseData.length) * 100)}%
              </small>
            </div>

            <button 
              className="btn-agro px-5 py-2 rounded-pill shadow-sm fw-bold"
              disabled={isLastSlide && !quizPassed} 
              onClick={() => {
                if (!isLastSlide) {
                  setCurrentSlide(currentSlide + 1);
                } else {
                  sendProgress(100);
                  alert("¡Certificado generado con éxito!");
                }
              }}
            >
              {isLastSlide ? 'Finalizar Curso' : 'Siguiente'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}