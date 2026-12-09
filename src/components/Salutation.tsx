'use client'

import { useMaintenant } from './horloge'

export function Salutation() {
  const maintenant = useMaintenant()
  const mot = maintenant && maintenant.getHours() >= 18 ? 'Bonsoir' : 'Bonjour'
  return <span suppressHydrationWarning>{mot}</span>
}
