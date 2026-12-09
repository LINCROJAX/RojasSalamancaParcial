import { useSalas } from '../../Hooks/useSalas'
import './SelectorSala.css'

// Lista las salas de salas_computo para elegir dónde ocurrió el incidente
// Campos: nombreSala (string), bloque (string), equiposActivos (number)
const SelectorSala = ({ salaSeleccionada, onSeleccionar }) => {
  const { salas, cargando, error } = useSalas()

  if (cargando) return <p>Cargando salas...</p>
  if (error) return <p className="error">Error: {error}</p>
  if (salas.length === 0) return <p>No hay salas registradas en salas_computo.</p>

  return (
    <div className="selector-sala">
      <h2>1. Selecciona la sala</h2>
      <ul>
        {salas.map((sala) => (
          <li key={sala.id}>
            <button
              type="button"
              className={salaSeleccionada?.id === sala.id ? 'activa' : ''}
              onClick={() => onSeleccionar(sala)}
            >
              <strong>{sala.nombreSala}</strong> — Bloque {sala.bloque} — {sala.equiposActivos} equipos activos
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default SelectorSala
