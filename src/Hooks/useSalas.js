import { useEffect, useState } from 'react'
import { suscribirSalas } from '../Services/salasService'

// Estado de las salas disponibles (salas_computo)
export const useSalas = () => {
  const [salas, setSalas] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const cancelar = suscribirSalas(
      (datos) => {
        setSalas(datos)
        setCargando(false)
      },
      (err) => {
        setError(err.message)
        setCargando(false)
      }
    )
    return cancelar
  }, [])

  return { salas, cargando, error }
}
