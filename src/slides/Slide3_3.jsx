import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Slide3_3 = ({ onComplete }) => {
  const audioRef = useRef(null);
  const [currentTime, setCurrentTime] = useState(0);

  const timeline = [
    { time: 0, text: "La agricultura de precisión utiliza datos satelitales." },
    { time: 4, text: "Esto permite optimizar el uso de fertilizantes en cada lote." },
    { time: 9, text: "Reduciendo costos y minimizando el impacto ambiental." },
    { time: 14, text: "El futuro del campo está en la toma de decisiones basada en datos." }
  ];

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  return (
    <div className="position-relative w-100 h-100 overflow-hidden bg-black rounded-4">
      
      {/* 1. IMAGEN DE FONDO */}
      <img 
        src="/assets/fondo_agro.jpg" 
        className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover opacity-50"
        alt="Campo"
      />

     
      {/* 2. AUDIO INVISIBLE */}
      <audio 
        ref={audioRef}
        autoPlay
        onTimeUpdate={handleTimeUpdate}
        onEnded={onComplete}
        src="/assets/locucion_final.mp3"
      />

      {/* 3. TEXTOS EN CASCADA CON TAMAÑO DINÁMICO */}
      <div className="position-relative h-100 d-flex align-items-center z-1 px-5">
        <div className="container-fluid">
          <div className="row">
            <div className="col-12 col-lg-8">
              
              <div className="d-flex flex-column gap-3">
                {timeline.map((item, index) => {
                  const isVisible = currentTime >= item.time;

                  return (
                    <div key={index} style={{ minHeight: 'fit-content' }}>
                      <AnimatePresence>
                        {isVisible && (
                          <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                          >
                            {/* USAMOS ESTILO EN LÍNEA PARA EL TAMAÑO:
                                1.8vw hará que el texto sea proporcional al ancho de la pantalla.
                                En 1200px, 1.8vw son aproximadamente 21px.
                            */}
                            <h3 
                              className="text-white fw-bold mb-0" 
                              style={{ 
                                fontSize: 'calc(1.2rem + 0.8vw)', // Esto es fluido: nunca es muy chico ni muy grande
                                textShadow: '2px 2px 10px rgba(0,0,0,0.9)',
                                lineHeight: '1.2'
                              }}
                            >
                              {item.text}
                            </h3>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
  
              </div>

            </div>
          </div>
        </div>
      </div>

  );
};