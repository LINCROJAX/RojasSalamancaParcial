import { useSalas } from '../../Hooks/useSalas'
import './SelectorSala.css'

// Lista las salas de salas_computo para elegir dónde ocurrió el incidente
// Campos: nombreSala (string), bloque (string), equiposActivos (number)
const SelectorSala = ({ salaSeleccionada, onSeleccionar }) => {
  const { salas, cargando, error } = useSalas()

  if (cargando) return <p className="estado">Cargando salas...</p>
  if (error) return <p className="error">Error: {error}</p>
  if (salas.length === 0) return <p className="estado">No hay salas registradas en salas_computo.</p>

  return (
    <section className="selector-sala aparecer">
      <h2>I. ¿Dónde ocurrió?</h2>
      <ol>
        {salas.map((sala) => (
          <li key={sala.id}>
            <button
              type="button"
              className={salaSeleccionada?.id === sala.id ? 'activa' : ''}
              onClick={() => onSeleccionar(sala)}
            >
              <span className="nombre">{sala.nombreSala}</span>
              <span className="meta">
                Bloque {sala.bloque} · {sala.equiposActivos} equipos activos
              </span>
            </button>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default SelectorSala
