'use client'

import Image from 'next/image'
import { useSyncExternalStore } from 'react'
import { CircleHelp, Moon, Sun } from 'lucide-react'
import { useMaintenant } from './horloge'

type Theme = 'light' | 'dark'

function abonnerTheme(rappel: () => void) {
  const obs = new MutationObserver(rappel)
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  return () => obs.disconnect()
}
const themeCourant = (): Theme => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')
const themeServeur = (): Theme => 'light'

function basculerTheme() {
  const suivant: Theme = themeCourant() === 'dark' ? 'light' : 'dark'
  document.documentElement.dataset.theme = suivant
  try {
    localStorage.setItem('pades-theme', suivant)
  } catch {
    /* stockage indisponible : le choix vaut pour la page en cours */
  }
}

export function EnTete() {
  const maintenant = useMaintenant()
  const theme = useSyncExternalStore(abonnerTheme, themeCourant, themeServeur)
  const date = maintenant?.toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <header className="pt-[22px]">
      <div className="conteneur flex items-center justify-between gap-4">
        <Image
          src="/marque/logo-pades.png"
          alt="PADES Microfinance"
          width={900}
          height={347}
          priority
          className="logo-marque h-9 w-auto sm:h-[46px]"
        />
        <div className="flex items-center gap-2.5">
          <span
            className="mr-1.5 hidden text-sm capitalize text-[var(--texte-3)] lg:inline"
            suppressHydrationWarning
          >
            {date}
          </span>
          <button
            type="button"
            className="btn btn-carre"
            onClick={basculerTheme}
            aria-label={theme === 'dark' ? 'Passer en thème clair' : 'Passer en thème sombre'}
            title={theme === 'dark' ? 'Thème clair' : 'Thème sombre'}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a href="#aide" className="btn btn-aide" aria-label="Aide">
            <CircleHelp size={18} />
            <span className="max-sm:hidden">Aide</span>
          </a>
        </div>
      </div>
    </header>
  )
}
