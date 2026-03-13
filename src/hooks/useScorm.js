
import { useEffect, useState } from 'react';

export const useScorm = () => {
  const [isLmsConnected, setIsLmsConnected] = useState(false);

  useEffect(() => {
    // Verificamos que el objeto exista antes de usarlo
    if (window.pipwerks && window.pipwerks.SCORM) {
      const scorm = window.pipwerks.SCORM;
      const connected = scorm.init();
      setIsLmsConnected(connected);

      if (connected) {
        console.log("✅ SCORM conectado desde el objeto global.");
      }
    } else {
      console.warn("⚠️ El objeto pipwerks.SCORM no se encontró en window.");
    }

    return () => {
      if (window.pipwerks && window.pipwerks.SCORM) {
        window.pipwerks.SCORM.quit();
      }
    };
  }, []);

  const sendProgress = (score = 100) => {
    if (window.pipwerks && window.pipwerks.SCORM) {
      const scorm = window.pipwerks.SCORM;
      scorm.set("cmi.core.score.raw", score);
      scorm.set("cmi.core.lesson_status", "completed");
      scorm.save();
    }
  };

  return { isLmsConnected, sendProgress };
};