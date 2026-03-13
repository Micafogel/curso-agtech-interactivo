import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Navigation, Droplets, Satellite, Info, ChevronRight } from 'lucide-react';

export const SlideRayosX = () => {
  const [scanPos, setScanPos] = useState(50);
  const [activePoint, setActivePoint] = useState(null);

  const dataPoints = [
    { id: 1, x: 25, y: 30, icon: <Navigation size={18} />, title: "GPS RTK", stat: "Precisión 2.5cm", desc: "Corrección centimétrica para evitar solapamientos." },
    { id: 2, x: 55, y: 65, icon: <Droplets size={18} />, title: "Sensor IoT", stat: "Humedad 18%", desc: "Dato real a 40cm de profundidad. Suelo óptimo." },
    { id: 3, x: 80, y: 40, icon: <Satellite size={18} />, title: "Mapa NDVI", stat: "Vigor Alto", desc: "Índice de biomasa capturado por satélite Sentinel-2." }
  ];

  const handleInteraction = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const x = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    setScanPos(x);

    // Detectar si el escáner toca algún punto automáticamente
    const hit = dataPoints.find(p => Math.abs(x - p.x) < 8);
    setActivePoint(hit || null);
  };

  return (
    <div 
      className="position-relative w-100 h-100 bg-black rounded-4 overflow-hidden shadow-inner"
      onMouseMove={handleInteraction}
      onTouchMove={handleInteraction}
      style={{ cursor: 'none' }}
    >
      {/* 1. IMAGEN DE FONDO */}
      <img 
        src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600" 
        className="position-absolute w-100 h-100 object-fit-cover opacity-50"
        alt="Lote"
      />

      {/* 2. EFECTO DE ESCANEO (CLIP-PATH) */}
      <div 
        className="position-absolute w-100 h-100"
        style={{ 
          background: 'rgba(25, 135, 84, 0.25)',
          clipPath: `inset(0 ${100 - scanPos}% 0 ${scanPos - 12}%)`,
          mixBlendMode: 'screen',
          backdropFilter: 'brightness(1.2) contrast(1.1)'
        }}
      />

      {/* 3. LÍNEA LÁSER */}
      <div 
        className="position-absolute h-100"
        style={{ 
          left: `${scanPos}%`, 
          width: '2px', 
          backgroundColor: '#198754', 
          boxShadow: '0 0 15px #198754',
          zIndex: 10
        }}
      />

      {/* 4. PUNTOS INTERACTIVOS (PINS) */}
      {dataPoints.map((point) => {
        const isSelected = activePoint?.id === point.id;
        return (
          <motion.div
            key={point.id}
            className="position-absolute d-flex align-items-center justify-content-center rounded-circle border"
            style={{ 
              top: `${point.y}%`, left: `${point.x}%`,
              width: '35px', height: '35px',
              backgroundColor: isSelected ? '#198754' : 'rgba(0,0,0,0.6)',
              borderColor: isSelected ? '#fff' : 'rgba(255,255,255,0.3)',
              transform: 'translate(-50%, -50%)',
              zIndex: 5
            }}
            animate={{ scale: isSelected ? 1.3 : 1, opacity: Math.abs(scanPos - point.x) < 20 ? 1 : 0.4 }}
          >
            <div className="text-white">{point.icon}</div>
          </motion.div>
        );
      })}

      {/* 5. TÍTULO Y HELP (TOP) */}
      <div className="position-absolute top-0 start-0 m-3 m-md-4 text-white z-3">
        <h5 className="fw-bold mb-0 shadow-text" style={{ fontSize: 'calc(0.9rem + 0.3vw)' }}>Dashboard de Telemetría</h5>
        <div className="d-flex align-items-center gap-2">
           <div className="spinner-grow spinner-grow-sm text-success" style={{width: '8px', height: '8px'}} />
           <small className="text-success fw-bold">Deslizá para inspeccionar</small>
        </div>
      </div>

      {/* 6. PANEL DE DATOS INFERIOR (REVELADO POR EL ESCÁNER) */}
      <AnimatePresence>
        {activePoint && (
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            className="position-absolute bottom-0 start-50 translate-middle-x mb-3 mb-md-4 p-3 rounded-4 shadow-lg text-white d-flex align-items-center gap-3"
            style={{ 
              width: '90%', maxWidth: '400px',
              backgroundColor: 'rgba(0,0,0,0.85)',
              border: '1px solid rgba(25, 135, 84, 0.5)',
              backdropFilter: 'blur(10px)',
              zIndex: 20
            }}
          >
            <div className="p-2 bg-success rounded-3 text-white">
              {activePoint.icon}
            </div>
            <div className="flex-grow-1 min-w-0">
              <h6 className="fw-bold mb-0 text-truncate">{activePoint.title}</h6>
              <div className="text-success small fw-bold mb-1">{activePoint.stat}</div>
              <p className="mb-0 text-white-50" style={{ fontSize: '0.7rem', lineHeight: '1.1' }}>{activePoint.desc}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};