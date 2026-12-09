import { useState } from 'react'
import SelectorSala from '../Components/SelectorSala/SelectorSala'
import FormularioIncidencia from '../Components/FormularioIncidencia/FormularioIncidencia'

// Página principal: elegir sala y reportar la falla
const ReporteIncidencias = () => {
  const [sala, setSala] = useState(null)

  return (
    <main className="app">
      <header>
        <h1>Reporte de incidencias</h1>
        <p className="subtitulo">Salas de cómputo — algo dejó de funcionar. Cuéntanos qué.</p>
      </header>
      <SelectorSala salaSeleccionada={sala} onSeleccionar={setSala} />
      {sala && <FormularioIncidencia key={sala.id} sala={sala} />}
    </main>
  )
}

export default ReporteIncidencias
