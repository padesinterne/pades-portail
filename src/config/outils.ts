import 'server-only'

/**
 * Catalogue des outils affichés sur le portail.
 *
 * Ajouter un outil = ajouter une entrée ici (et, s'il est accessible,
 * sa variable d'adresse dans .env.local / l'hébergeur).
 * Le portail ne gère aucune authentification : chaque carte renvoie vers
 * l'écran de connexion propre à l'application (phase 1).
 */

export type IconeOutil = 'credit' | 'caisse' | 'percom' | 'rh' | 'assistant' | 'reclamations'

type DefinitionOutil = {
  id: string
  nom: string
  description: string
  profils: string[]
  icone: IconeOutil
  /** Couleur d'accent de la carte (hexadécimal). */
  couleur: string
  /** Mots-clés supplémentaires pour la recherche. */
  motsCles: string[]
  /** Nom de la variable d'environnement contenant l'adresse ; absent = outil en préparation. */
  variableUrl?: string
  libelleAction?: string
  nouvelOnglet?: boolean
}

export type EtatOutil = 'disponible' | 'a-configurer' | 'bientot'

export type Outil = Omit<DefinitionOutil, 'variableUrl'> & {
  etat: EtatOutil
  url: string | null
}

const DEFINITIONS: DefinitionOutil[] = [
  {
    id: 'credit',
    nom: 'Credit Manager',
    description:
      'Instruction, comités et suivi des crédits classiques et Tontine, de la demande au décaissement.',
    profils: ['Agents de crédit', 'RA', 'Comités', 'Direction'],
    icone: 'credit',
    couleur: '#234E95',
    motsCles: ['credit', 'tontine', 'comite', 'dossier', 'pret', 'decaissement'],
    variableUrl: 'PORTAIL_URL_CREDIT',
  },
  {
    id: 'caisse',
    nom: 'CASH CONTROL',
    description:
      'Contrôle des espèces, brouillard de caisse, ouverture et clôture des journées en agence.',
    profils: ['Caissiers', 'Chefs de caisse', 'RA', 'Contrôle permanent'],
    icone: 'caisse',
    couleur: '#0E9F6E',
    motsCles: ['caisse', 'cash', 'controle', 'brouillard', 'journee', 'especes'],
    variableUrl: 'PORTAIL_URL_CAISSE',
  },
  {
    id: 'percom',
    nom: 'PERCOM',
    description:
      "Performance commerciale : objectifs, fiches d'activité, classements et rapports par équipe et agence.",
    profils: ['Agents', "Chefs d'équipe", 'RA', 'Direction'],
    icone: 'percom',
    couleur: '#E07A12',
    motsCles: ['percom', 'performance', 'commercial', 'objectifs', 'fiches', 'classement'],
    variableUrl: 'PORTAIL_URL_PERCOM',
  },
  {
    id: 'rh',
    nom: 'PADES RH',
    description: 'Dossiers du personnel, contrats, affectations, congés et portail salarié.',
    profils: ['RH', 'DAF', 'Responsables N+1', 'Salariés'],
    icone: 'rh',
    couleur: '#6D4FC2',
    motsCles: ['rh', 'ressources humaines', 'conges', 'personnel', 'salarie', 'contrat'],
    variableUrl: 'PORTAIL_URL_RH',
  },
  {
    id: 'assistant',
    nom: 'Assistant PADES',
    description:
      'Posez vos questions sur les produits, procédures et services PADES, à toute heure.',
    profils: ['Tous les collaborateurs'],
    icone: 'assistant',
    couleur: '#E43534',
    motsCles: ['assistant', 'chatbot', 'chat', 'aide', 'question'],
    variableUrl: 'PORTAIL_URL_ASSISTANT',
    libelleAction: "Ouvrir l'assistant",
    nouvelOnglet: true,
  },
  {
    id: 'reclamations',
    nom: 'Réclamations',
    description:
      'Enregistrement, traitement et suivi des réclamations clients avec délais de réponse.',
    profils: ['Service clients', 'Contrôle'],
    icone: 'reclamations',
    couleur: '#7A8397',
    motsCles: ['reclamation', 'plainte', 'client'],
  },
]

/**
 * N'accepte que des adresses https (http seulement vers localhost, pour le développement),
 * afin qu'une valeur mal saisie ne produise jamais de lien javascript:, data:, etc.
 */
function adresseValide(valeur: string | undefined): string | null {
  if (!valeur) return null
  try {
    const url = new URL(valeur.trim())
    const local = url.hostname === 'localhost' || url.hostname === '127.0.0.1'
    if (url.protocol === 'https:' || (url.protocol === 'http:' && local)) return url.toString()
  } catch {
    /* adresse invalide */
  }
  return null
}

export function chargerOutils(): Outil[] {
  return DEFINITIONS.map(({ variableUrl, ...def }) => {
    if (!variableUrl) return { ...def, etat: 'bientot', url: null }
    const url = adresseValide(process.env[variableUrl])
    return { ...def, etat: url ? 'disponible' : 'a-configurer', url }
  })
}
