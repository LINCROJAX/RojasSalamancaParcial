import { collection, onSnapshot } from 'firebase/firestore'
import { db } from '../Firebase/config.js'

const salasRef = collection(db, 'salas_computo')

// Escucha en tiempo real la colección salas_computo.
// Devuelve la función para cancelar la suscripción.
export const suscribirSalas = (onDatos, onError) =>
  onSnapshot(
    salasRef,
    (snap) => onDatos(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
    onError
  )
