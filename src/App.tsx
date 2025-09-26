import { useState } from 'react'
import './App.css'

type WorkoutType = 'calories' | 'strength' | 'relax' | null

function App() {
  const [selectedWorkout, setSelectedWorkout] = useState<WorkoutType>(null)
  const [completedExercises, setCompletedExercises] = useState<number[]>([])

  const getRoutine = (type: WorkoutType): string[] => {
    switch (type) {
      case 'calories':
        return [
          '🏃‍♂️ 2 min - Saltos en el lugar',
          '🔥 1 min - Burpees',
          '⚡ 2 min - Mountain climbers',
          '💨 1 min - Descanso',
          '🦵 2 min - Sentadillas con salto',
          '💪 2 min - Flexiones explosivas'
        ]
      case 'strength':
        return [
          '💪 3 series x 15 - Flexiones',
          '🦵 3 series x 20 - Sentadillas',
          '🏋️ 3 series x 30seg - Plancha',
          '🔄 3 series x 12 - Lunges',
          '💥 3 series x 10 - Flexiones diamante',
          '🏃 3 series x 15 - Sentadillas búlgaras'
        ]
      case 'relax':
        return [
          '🧘 2 min - Respiración profunda',
          '🤸 3 min - Estiramientos de cuello y hombros',
          '🦋 2 min - Estiramiento de mariposa',
          '🐱 2 min - Postura gato-vaca',
          '🌙 1 min - Relajación final'
        ]
      default:
        return []
    }
  }

  return (
    <div className="app">
      <div className="app-title">💪 FitExpress</div>
      <h1>¿Qué quieres hacer hoy?</h1>
      
      <div className="buttons-container">
        <button 
          className="workout-btn calories"
          onClick={() => setSelectedWorkout('calories')}
        >
          🔥 Quemar calorías
        </button>
        
        <button 
          className="workout-btn strength"
          onClick={() => setSelectedWorkout('strength')}
        >
          💪 Ganar fuerza
        </button>
        
        <button 
          className="workout-btn relax"
          onClick={() => setSelectedWorkout('relax')}
        >
          🧘 Relajarme
        </button>
      </div>

      {selectedWorkout && (
        <div className="routine-display">
          <h2>Tu rutina:</h2>
          <div className="exercise-list">
            {getRoutine(selectedWorkout).map((exercise, index) => (
              <div 
                key={index} 
                className={`exercise-item ${completedExercises.includes(index) ? 'completed' : ''}`}
                onClick={() => {
                  if (completedExercises.includes(index)) {
                    setCompletedExercises(completedExercises.filter(i => i !== index))
                  } else {
                    setCompletedExercises([...completedExercises, index])
                  }
                }}
              >
                <span className="check-icon">
                  {completedExercises.includes(index) ? '✅' : '⭕'}
                </span>
                {exercise}
              </div>
            ))}
          </div>
          <button 
            className="reset-btn"
            onClick={() => {
              setSelectedWorkout(null)
              setCompletedExercises([])
            }}
          >
            Elegir otra rutina
          </button>
        </div>
      )}
    </div>
  )
}

export default App