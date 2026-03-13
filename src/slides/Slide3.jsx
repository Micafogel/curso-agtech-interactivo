import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Slide3 = ({ onComplete }) => {
  const audioRef = useRef(null);
  const [currentTime, setCurrentTime] = useState(0);

  const timeline = [
    { time: 0, text: "La agricultura de precisión utiliza datos satelitales." },
    { time: 2, text: "Esto permite optimizar el uso de fertilizantes en cada lote." },
    /*
    { time: 9, text: "Reduciendo costos y minimizando el impacto ambiental." },
    { time: 14, text: "El futuro del campo está en la toma de decisiones basada en datos." }*/
  ];

  // EFECTO PARA INICIO AUTOMÁTICO
  useEffect(() => {
    if (audioRef.current) {
      // Intentamos reproducir apenas carga el componente
      const playPromise = audioRef.current.play();

      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.log("Autoplay bloqueado. El usuario debe haber interactuado antes.");
        });
      }
    }
  }, []);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleEnded = () => {
    if (onComplete) onComplete();
  };

  return (
    <div className="position-relative w-100 h-100 overflow-hidden bg-black d-flex align-items-center rounded-4 shadow-lg">
      
      {/* 1. VIDEO DE FONDO (LOOP, MUDO, AUTO) */}
      <video 
        autoPlay 
        muted 
        loop 
        playsInline
        className="position-absolute w-100 h-100 object-fit-cover opacity-40"
      >
        <source src="/assets/campo_vuelo_dron.mp4" type="video/mp4" />
      </video>

      {/* 2. AUDIO OCULTO (EL MOTOR DEL SLIDE) */}
      <audio 
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        src="/assets/locucion_precision.mp3"
        autoPlay // Intentar autoplay nativo
      />

      {/* 3. TEXTO SINCRONIZADO */}
      <div className="container position-relative z-1">
        <div className="row justify-content-end">
          <div className="col-md-7 pe-md-5"> 
            <div className="p-5" style={{ minHeight: '300px', display: 'flex', alignItems: 'center' }}>
              <AnimatePresence mode="wait">
                {timeline.map((item, index) => {
                  const isVisible = currentTime >= item.time && 
                                   (index === timeline.length - 1 || currentTime < timeline[index + 1].time);
                  
                  return isVisible && (
                    <motion.h2
                      key={index}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -30 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className="text-white fw-bold display-5 text-end lh-sm"
                      style={{ textShadow: '2px 2px 10px rgba(0,0,0,0.8)' }}
                    >
                      {item.text}
                    </motion.h2>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    
    </div>
  );
};