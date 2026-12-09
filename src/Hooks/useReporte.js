import { useState } from 'react'
import { crearReporte } from '../Services/reportesService'

// Estado del envío de un reporte (reportes_fallas)
export const useReporte = () => {
  const [enviando, setEnviando] = useState(false)
  const [mensaje, setMensaje] = useState('')

  // Devuelve true si se guardó correctamente
  const enviarReporte = async (datos) => {
    setEnviando(true)
    setMensaje('')
    try {
      const id = await crearReporte(datos)
      setMensaje(`Ticket guardado (id: ${id})`)
      return true
    } catch (err) {
      setMensaje(`Error al guardar: ${err.message}`)
      return false
    } finally {
      setEnviando(false)
    }
  }

  return { enviarReporte, enviando, mensaje }
}
