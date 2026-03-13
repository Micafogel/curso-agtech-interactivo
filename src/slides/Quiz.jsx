import { useState } from 'react';

export const Quiz = ({ onPass }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const questions = [
    {
      pregunta: "¿Cuál es el beneficio principal de la telemetría en el agro?",
      opciones: ["Reducir el tamaño de las máquinas", "Obtener datos en tiempo real", "Eliminar el uso de semillas"],
      correcta: 1
    },
    {
      pregunta: "¿Qué tecnología se usa para mapear la variabilidad del suelo desde el aire?",
      opciones: ["Sensores de humedad", "Drones con cámaras multiespectrales", "GPS de mano"],
      correcta: 1
    },
    {
      pregunta: "¿Qué significa VRT en agricultura de precisión?",
      opciones: ["Variable Rate Technology", "Virtual Reality Training", "Visual Remote Tracking"],
      correcta: 0
    },
    {
      pregunta: "¿Cuál es el objetivo de la siembra variable?",
      opciones: ["Sembrar siempre la misma cantidad", "Ajustar la densidad de semillas según el potencial del suelo", "Gastar más combustible"],
      correcta: 1
    },
    {
      pregunta: "¿Qué herramienta es fundamental para el guiado automático de tractores?",
      opciones: ["Brújula magnética", "GPS de alta precisión (RTK)", "Mapas de papel"],
      correcta: 1
    }
  ];

  const handleAnswer = (index) => {
    let currentScore = score;
    if (index === questions[currentQuestion].correcta) {
      currentScore = score + 1;
      setScore(currentScore);
    }

    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowResult(true);
      // Calculamos si aprobó (ej: más del 60%, o sea 3 de 5)
      if (currentScore >= 3) {
        onPass(currentScore * 20); // Pasamos la nota (0 a 100)
      }
    }
  };

  if (showResult) {
    return (
      <div className="text-center p-4">
        <h3 className="mb-3">Resultado de la Evaluación</h3>
        <div className="display-4 fw-bold mb-3">{score} / {questions.length}</div>
        {score >= 3 ? (
          <p className="text-success fw-bold">¡Aprobado! Ya podés finalizar el curso.</p>
        ) : (
          <div>
            <p className="text-danger">No alcanzaste el puntaje mínimo.</p>
            <button className="btn btn-warning" onClick={() => window.location.reload()}>Reintentar</button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="p-4">
      <div className="d-flex justify-content-between mb-3">
        <span className="badge bg-agro-green">Pregunta {currentQuestion + 1} de {questions.length}</span>
      </div>
      <h4 className="mb-4">{questions[currentQuestion].pregunta}</h4>
      <div className="d-grid gap-3">
        {questions[currentQuestion].opciones.map((opt, i) => (
          <button key={i} className="btn btn-outline-dark p-3 text-start" onClick={() => handleAnswer(i)}>
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
};