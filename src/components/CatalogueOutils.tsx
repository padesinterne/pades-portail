'use client'

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import {
  ArrowRight,
  Banknote,
  ChartNoAxesCombined,
  Clock,
  FileText,
  Landmark,
  MessagesSquare,
  Search,
  Settings2,
  Users,
  type LucideIcon,
} from 'lucide-react'
import type { EtatOutil, IconeOutil, Outil } from '@/config/outils'

const ICONES: Record<IconeOutil, LucideIcon> = {
  credit: Landmark,
  caisse: Banknote,
  percom: ChartNoAxesCombined,
  rh: Users,
  assistant: MessagesSquare,
  reclamations: FileText,
}

const LIBELLES_ETAT: Record<EtatOutil, string> = {
  disponible: 'Disponible',
  'a-configurer': 'Adresse à configurer',
  bientot: 'Bientôt',
}

const normaliser = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

/** `children` : l'accroche, affichée à gauche de la recherche. */
export function CatalogueOutils({ outils, children }: { outils: Outil[]; children: ReactNode }) {
  const [requete, setRequete] = useState('')
  const champ = useRef<HTMLInputElement>(null)

  // Ctrl+K / ⌘K : focus sur la recherche.
  useEffect(() => {
    function surTouche(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        champ.current?.focus()
        champ.current?.select()
      }
    }
    window.addEventListener('keydown', surTouche)
    return () => window.removeEventListener('keydown', surTouche)
  }, [])

  const terme = normaliser(requete.trim())
  const visibles = terme
    ? outils.filter((o) => normaliser([o.nom, ...o.motsCles].join(' ')).includes(terme))
    : outils

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-8 pb-[34px] pt-16 max-sm:gap-6 max-sm:pb-6 max-sm:pt-10">
        <div>{children}</div>
        <label className="recherche">
          <Search size={18} aria-hidden />
          <input
            ref={champ}
            type="search"
            value={requete}
            onChange={(e) => setRequete(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                setRequete('')
                e.currentTarget.blur()
              }
            }}
            placeholder="Rechercher un outil…"
            autoComplete="off"
            aria-label="Rechercher un outil"
            aria-controls="catalogue-outils"
          />
          <kbd className="max-sm:hidden">Ctrl K</kbd>
        </label>
      </div>

      <section
        id="catalogue-outils"
        aria-label="Outils du SIG"
        className="grid grid-cols-1 gap-4 pb-7 sm:grid-cols-2 sm:gap-[22px] lg:grid-cols-3"
      >
        {visibles.map((outil, i) => (
          <CarteOutil key={outil.id} outil={outil} rang={i} />
        ))}
      </section>

      {visibles.length === 0 && (
        <p className="pb-14 pt-10 text-center text-[17px] text-[var(--texte-3)]" role="status">
          Aucun outil ne correspond à « {requete.trim()} ».
        </p>
      )}
    </>
  )
}

function CarteOutil({ outil, rang }: { outil: Outil; rang: number }) {
  const Icone = ICONES[outil.icone]
  const style = { '--c': outil.couleur, animationDelay: `${0.05 + rang * 0.07}s` } as CSSProperties

  const contenu = (
    <>
      <div className="flex items-start justify-between">
        <div className="carte-ico">
          <Icone size={26} strokeWidth={1.7} aria-hidden />
        </div>
        <span className="statut" data-etat={outil.etat}>
          <span className="statut-point" aria-hidden />
          {LIBELLES_ETAT[outil.etat]}
        </span>
      </div>
      <h2 className="carte-nom">{outil.nom}</h2>
      <p className="carte-desc">{outil.description}</p>
      <div className="mt-0.5 flex flex-wrap gap-1.5">
        {outil.profils.map((p) => (
          <span key={p} className="profil">
            {p}
          </span>
        ))}
      </div>
      <div className="carte-bas">
        {outil.etat === 'disponible'
          ? (outil.libelleAction ?? 'Accéder')
          : outil.etat === 'bientot'
            ? 'En préparation'
            : 'Indisponible pour le moment'}
        <span className="carte-fleche" aria-hidden>
          {outil.etat === 'disponible' ? (
            <ArrowRight size={18} />
          ) : outil.etat === 'bientot' ? (
            <Clock size={18} />
          ) : (
            <Settings2 size={18} />
          )}
        </span>
      </div>
    </>
  )

  if (outil.etat === 'disponible' && outil.url) {
    return (
      <a
        className="carte"
        style={style}
        href={outil.url}
        {...(outil.nouvelOnglet ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        aria-label={`${outil.libelleAction ?? 'Accéder à'} ${outil.nom}${outil.nouvelOnglet ? ' (nouvel onglet)' : ''}`}
      >
        {contenu}
      </a>
    )
  }

  return (
    <div className="carte" style={style} aria-disabled="true">
      {contenu}
    </div>
  )
}
