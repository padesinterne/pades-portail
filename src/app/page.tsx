import Image from 'next/image'
import { CatalogueOutils } from '@/components/CatalogueOutils'
import { EnTete } from '@/components/EnTete'
import { Salutation } from '@/components/Salutation'
import { chargerOutils } from '@/config/outils'

export default function Accueil() {
  const outils = chargerOutils()
  const contactSupport = process.env.PORTAIL_CONTACT_SUPPORT?.trim()

  return (
    <>
      <div className="filigrane" aria-hidden />
      <EnTete />

      <main className="conteneur">
        <CatalogueOutils outils={outils}>
          <p className="inline-flex items-center gap-2.5 text-[13px] font-bold uppercase tracking-[0.14em] text-[var(--lien)]">
            <Image src="/marque/cauris-or.png" alt="" width={18} height={25} />
            Système d&apos;information PADES
          </p>
          <h1 className="mb-3 mt-3.5 text-[clamp(34px,4.4vw,52px)] font-extrabold leading-[1.05] tracking-[-0.02em]">
            <Salutation />, bienvenue sur <br className="max-sm:hidden" />
            le <span className="text-[var(--lien)]">SIG PADES</span>
          </h1>
          <p className="m-0 max-w-[560px] text-[19px] leading-[1.45] text-[var(--texte-2)]">
            Tous vos outils métier, un seul point d&apos;entrée. Choisissez l&apos;application dont
            vous avez besoin.
          </p>
        </CatalogueOutils>

        <section id="aide" className="bandeau mb-10 mt-2 scroll-mt-6">
          <p className="relative z-10 m-0 text-base opacity-95">
            <strong>Première connexion ?</strong> Vos identifiants vous sont remis par
            l&apos;administrateur de chaque outil.
            {contactSupport
              ? ` En cas de difficulté, contactez le support informatique : ${contactSupport}.`
              : ' En cas de difficulté, contactez le support informatique.'}
          </p>
        </section>
      </main>

      <footer className="mt-auto border-t border-[var(--bord)] py-5 text-sm text-[var(--texte-3)]">
        <div className="conteneur flex flex-wrap items-center justify-between gap-3">
          <span>© {new Date().getFullYear()} PADES Microfinance · Portail SIG</span>
          <span className="text-xs font-bold uppercase tracking-[0.08em] text-[var(--gris)]">
            Créons des communautés fortes !
          </span>
        </div>
      </footer>
    </>
  )
}
