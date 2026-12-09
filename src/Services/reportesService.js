import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { db } from '../Firebase/config'

const reportesRef = collection(db, 'reportes_fallas')

// Guarda un ticket en reportes_fallas y devuelve su id.
export const crearReporte = async ({ sala, numeroEquipo, descripcionFalla, reportadoPor, prioridad }) => {
  const ref = await addDoc(reportesRef, {
    sala,
    numeroEquipo,
    descripcionFalla,
    reportadoPor,
    prioridad,
    fecha: serverTimestamp(),
  })
  return ref.id
}
