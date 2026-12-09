import { useState } from 'react'
import { useReporte } from '../../Hooks/useReporte'
import './FormularioIncidencia.css'

const inicial = { numeroEquipo: '', descripcionFalla: '', reportadoPor: '', prioridad: 'Baja' }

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

  return (
    <form className="formulario-incidencia" onSubmit={enviar}>
      <h2>2. Reportar falla en {sala.nombreSala}</h2>

      <label>
        Número de equipo
        <input name="numeroEquipo" value={form.numeroEquipo} onChange={cambiar} required />
      </label>

      <label>
        Prioridad
        <select name="prioridad" value={form.prioridad} onChange={cambiar}>
          <option>Baja</option>
          <option>Media</option>
          <option>Alta</option>
        </select>
      </label>

      <label>
        Descripción de la falla
        <textarea name="descripcionFalla" value={form.descripcionFalla} onChange={cambiar} required />
      </label>

      <label>
        Reportado por
        <input name="reportadoPor" value={form.reportadoPor} onChange={cambiar} required />
      </label>

      <button type="submit" disabled={enviando}>
        {enviando ? 'Guardando...' : 'Enviar reporte'}
      </button>

      {mensaje && <p>{mensaje}</p>}
    </form>
  )
}

export default FormularioIncidencia
