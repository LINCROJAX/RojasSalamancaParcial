import { useState } from 'react'
import { useReporte } from '../../Hooks/useReporte'
import './FormularioIncidencia.css'

const inicial = { numeroEquipo: '', descripcionFalla: '', reportadoPor: '', prioridad: 'Baja' }
const PRIORIDADES = ['Baja', 'Media', 'Alta']

// Registra un incidente para la sala seleccionada
// Campos: sala, numeroEquipo, descripcionFalla, reportadoPor, prioridad (string)
const FormularioIncidencia = ({ sala }) => {
  const [form, setForm] = useState(inicial)
  const { enviarReporte, enviando, mensaje } = useReporte()

  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const enviar = async (e) => {
    e.preventDefault()
    const ok = await enviarReporte({
      sala: sala.nombreSala,
      numeroEquipo: form.numeroEquipo.trim(),
      descripcionFalla: form.descripcionFalla.trim(),
      reportadoPor: form.reportadoPor.trim(),
      prioridad: form.prioridad,
    })
    if (ok) setForm(inicial)
  }

  const esError = mensaje.startsWith('Error')

  return (
    <form className="formulario-incidencia aparecer" onSubmit={enviar}>
      <h2>II. Falla en {sala.nombreSala}</h2>

      <label>
        <span>Número de equipo</span>
        <input name="numeroEquipo" value={form.numeroEquipo} onChange={cambiar} required />
      </label>

      <fieldset className="prioridad">
        <legend>Prioridad</legend>
        {PRIORIDADES.map((p) => (
          <label key={p} className={`pill ${p.toLowerCase()}`}>
            <input
              type="radio"
              name="prioridad"
              value={p}
              checked={form.prioridad === p}
              onChange={cambiar}
            />
            <span>{p}</span>
          </label>
        ))}
      </fieldset>

      <label>
        <span>Descripción de la falla</span>
        <textarea
          name="descripcionFalla"
          rows="3"
          value={form.descripcionFalla}
          onChange={cambiar}
          required
        />
      </label>

      <label>
        <span>Reportado por</span>
        <input name="reportadoPor" value={form.reportadoPor} onChange={cambiar} required />
      </label>

      <button type="submit" className="enviar" disabled={enviando}>
        {enviando ? 'Guardando...' : 'Enviar reporte'}
      </button>

      {mensaje && <p className={esError ? 'error' : 'exito'}>{mensaje}</p>}
    </form>
  )
}

export default FormularioIncidencia
