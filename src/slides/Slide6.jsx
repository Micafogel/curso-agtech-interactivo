import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, Droplets, Radio } from 'lucide-react';

export const Slide6 = () => {
  const [activeZone, setActiveZone] = useState(null);

  const zonas = [
    {
      id: 'loma',
      top: '80%', left: '50%',
      title: "Zona de Loma (Baja Humedad)",
      icon: <Target className="text-danger" />,
      info: "Aquí aplicamos **Siembra Variable**. Reducimos la densidad de semillas porque el suelo tiene menor capacidad de retención hídrica."
    },
    {
      id: 'media',
      top: '55%', left: '50%',
      title: "Zona Media (Potencial Alto)",
      icon: <Droplets className="text-primary" />,
      info: "Aplicación de **Fertilización Variable**. Maximizamos el insumo donde la planta tiene más recursos para transformarlo en rinde."
    },
    {
      id: 'bajo',
      top: '50%', left: '35%',
      title: "Zona de Bajo (Riesgo de Encharcamiento)",
      icon: <Radio className="text-warning" />,
      info: "Monitoreo con **Sensores de Humedad IoT**. Controlamos el drenaje para evitar la asfixia radicular en épocas de lluvia."
    }
  ];

  return (
    <div className="w-100 h-100 position-relative bg-dark rounded-4 overflow-hidden">
      
      {/* 1. IMAGEN DEL LOTE (VISTA AÉREA) */}
       <img 
        src="/assets/muestreo.jpg" 
        className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover opacity-75"
        alt="Mapa del lote"
      />

      <div className="position-absolute top-0 start-0 m-4 text-white z-2">
        <h2 className="fw-bold">Mapa de Prescripción Variable</h2>
        <p>Hacé clic en los puntos tácticos del lote para ver la estrategia.</p>
      </div>

      {/* 2. PUNTOS INTERACTIVOS (PINS) */}
      {zonas.map((zona) => (
        <motion.button
          key={zona.id}
          className="btn btn-light rounded-circle p-2 position-absolute shadow-lg border-3 border-white"
          style={{ top: zona.top, left: zona.left, zIndex: 10 }}
          whileHover={{ scale: 1.2 }}
          animate={{ pulse: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          onClick={() => setActiveZone(zona)}
        >
          {zona.icon}
        </motion.button>
      ))}

      {/* 3. POP-UP DE INFORMACIÓN LATERAL */}
      <AnimatePresence>
        {activeZone && (
          <motion.div
            initial={{ x: 400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 400, opacity: 0 }}
            className="position-absolute top-0 end-0 h-100 bg-white shadow-lg p-5 d-flex flex-column justify-content-center"
            style={{ width: '350px', zIndex: 20, borderLeft: '5px solid #198754' }}
          >
            <button 
              className="btn btn-close position-absolute top-0 end-0 m-3" 
              onClick={() => setActiveZone(null)} 
            />
            <div className="mb-4 d-flex align-items-center gap-3">
              <span className="p-3 bg-light rounded-3">{activeZone.icon}</span>
              <h4 className="mb-0 fw-bold text-success">{activeZone.title}</h4>
            </div>
            <p className="lead fs-6 text-muted">{activeZone.info}</p>
          </motion.div>
        )}
      </AnimatePresence>


    </div>
  );
};