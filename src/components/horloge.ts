'use client'

import { useSyncExternalStore } from 'react'

/** Minute courante (horodatage arrondi), ou null pendant le rendu serveur. */
function abonner(rappel: () => void) {
  const id = setInterval(rappel, 30_000)
  return () => clearInterval(id)
}
const minuteCourante = () => Math.floor(Date.now() / 60_000) * 60_000
const surServeur = () => null

export function useMaintenant(): Date | null {
  const ms = useSyncExternalStore(abonner, minuteCourante, surServeur)
  return ms === null ? null : new Date(ms)
}
