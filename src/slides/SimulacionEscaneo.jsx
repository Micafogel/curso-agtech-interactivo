import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Radio, Search, CheckCircle2 } from 'lucide-react';

export const SimulacionEscaneo = ({ onPass }) => {
  const [foundPoints, setFoundPoints] = useState([]);
  const [activeInfo, setActiveInfo] = useState(null);

  const totalPoints = 3;

  const points = [
    { id: 1, top: '25%', left: '30%', title: "Déficit Hídrico", desc: "Escaneo térmico detectó estrés en esta zona. Requiere riego dirigido." },
    { id: 2, top: '60%', left: '70%', title: "Anomalía de Crecimiento", desc: "El índice NDVI muestra baja biomasa. Posible falta de nitrógeno." },
    { id: 3, top: '45%', left: '45%', title: "Zona Óptima", desc: "Punto de referencia con máxima eficiencia fotosintética." }
  ];

  const handlePointClick = (point) => {
    if (!foundPoints.includes(point.id)) {
      const newFound = [...foundPoints, point.id];
      setFoundPoints(newFound);
      if (newFound.length === totalPoints && onPass) {
        onPass(100); // Avisamos que completó la exploración
      }
    }
    setActiveInfo(point);
  };

  return (
    <div className="position-relative w-100 h-100 bg-black rounded-4 overflow-hidden cursor-crosshair">
      
      {/* 1. FONDO: CAPA SATELITAL REAL */}
      <img 
        src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600" 
        className="w-100 h-100 object-fit-cover opacity-50"
        alt="Lote"
      />

      {/* 2. OVERLAY: LA "RED" DIGITAL */}
      <div 
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{ 
          backgroundImage: 'radial-gradient(circle, rgba(25, 135, 84, 0.1) 1px, transparent 1px)',
          backgroundSize: '30px 30px'
        }}
      ></div>

      {/* 3. PUNTOS A ENCONTRAR */}
      {points.map((point) => (
        <div 
          key={point.id}
          className="position-absolute"
          style={{ top: point.top, left: point.left, transform: 'translate(-50%, -50%)' }}
        >
          {/* Círculo de escaneo sutil */}
          <motion.div
            onClick={() => handlePointClick(point)}
            className="rounded-circle d-flex align-items-center justify-content-center"
            style={{ 
              width: '60px', height: '60px', 
              border: foundPoints.includes(point.id) ? '2px solid #198754' : '1px dashed rgba(255,255,255,0.3)',
              backgroundColor: foundPoints.includes(point.id) ? 'rgba(25, 135, 84, 0.2)' : 'transparent',
              cursor: 'pointer'
            }}
            whileHover={{ scale: 1.2, borderColor: '#198754' }}
          >
            {foundPoints.includes(point.id) ? (
              <CheckCircle2 className="text-success" size={24} />
            ) : (
              <Radio className="text-white-50 animate-pulse" size={20} />
            )}
          </motion.div>
        </div>
      ))}

      {/* 4. INTERFAZ DE ESCANEO (HUD) */}
      <div className="position-absolute top-0 start-0 m-4 text-white z-2">
        <h2 className="fw-bold mb-0">Escaneo de Biosensores</h2>
        <p className="text-success mb-0 fw-bold">
          <Search size={16} className="me-2" />
          Objetivos encontrados: {foundPoints.length} / {totalPoints}
        </p>
      </div>

      {/* 5. PANEL DE INFORMACIÓN (GLASSMORPHISM) */}
      <AnimatePresence>
        {activeInfo && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="position-absolute bottom-0 start-50 translate-middle-x mb-4 p-4 rounded-4 shadow-lg text-white"
            style={{ 
              width: '90%', maxWidth: '500px',
              backgroundColor: 'rgba(0,0,0,0.7)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(25, 135, 84, 0.5)'
            }}
          >
            <h5 className="text-success fw-bold">{activeInfo.title}</h5>
            <p className="small mb-0 text-white-50">{activeInfo.desc}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Efecto de línea de escaneo que sube y baja */}
      <motion.div 
        className="position-absolute w-100 h-1"
        style={{ height: '2px', background: 'linear-gradient(90deg, transparent, #198754, transparent)', zIndex: 1 }}
        animate={{ top: ['0%', '100%', '0%'] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  );
};