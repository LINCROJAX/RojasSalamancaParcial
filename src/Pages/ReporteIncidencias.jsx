import { useState } from 'react'
import SelectorSala from '../Components/SelectorSala/SelectorSala'
import FormularioIncidencia from '../Components/FormularioIncidencia/FormularioIncidencia'

// Página principal: elegir sala y reportar la falla
const ReporteIncidencias = () => {
  const [sala, setSala] = useState(null)

  return (
    <main className="app">
      <h1>Reporte de incidencias - Salas de cómputo</h1>
      <SelectorSala salaSeleccionada={sala} onSeleccionar={setSala} />
      {sala && <FormularioIncidencia key={sala.id} sala={sala} />}
    </main>
  )
}

export default ReporteIncidencias
