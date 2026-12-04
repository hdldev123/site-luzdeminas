import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import AchievementsCard from "./AchievementsCard";
import { MedalIcon, CaptureIcon, CheckIcon } from "./Icons";

export default function Gamification() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-dark to-brand-darker py-20 text-white sm:py-24">
      <div
        className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-brand-orange/20 blur-3xl"
        aria-hidden="true"
      />
      {/* Grão: mesma matéria do hero, costura as superfícies escuras */}
      <div aria-hidden="true" className="grain-overlay absolute inset-0" />

      <div className="container-page relative grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            align="left"
            invert
            eyebrow="Gamificação"
            title="Cada atrativo descoberto vira medalha"
            description="Transforme o passeio num jogo: chegue ao atrativo, capture a medalha daquele lugar e acumule pontos. São 52 atrativos, cada um com arte própria, esperando por você na região."
          />

          <ul className="mt-8 space-y-4">
            {[
              {
                icon: CaptureIcon,
                text: "Captura liberada a até 70 m do atrativo, com a visita validada nos nossos servidores.",
              },
              {
                icon: MedalIcon,
                text: "Medalhas de bronze, prata, ouro e diamante — até a Caçador de Cachoeiras.",
              },
              {
                icon: CheckIcon,
                text: "Progresso salvo no seu perfil: acompanhe quantos atrativos faltam.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Reveal as="li" key={item.text} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-orange/20 text-brand-orange">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-white/85">{item.text}</span>
                </Reveal>
              );
            })}
          </ul>
        </div>

        <Reveal delay={120} className="relative">
          <AchievementsCard />
        </Reveal>
      </div>
    </section>
  );
}
