import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import Carousel from "./Carousel";
import { RouteIcon, MapPinIcon, CaptureIcon } from "./Icons";

const STEPS = [
  {
    icon: RouteIcon,
    title: "Escolha uma rota",
    text: "Em Destinos Turísticos, escolha Cataguases, Itamarati de Minas ou Leopoldina/Piacatuba e veja os atrativos na ordem sugerida.",
  },
  {
    icon: MapPinIcon,
    title: "Chegue até o atrativo",
    text: "Siga o roteiro com o “Como chegar” no seu app de mapas e ouça a história de cada lugar no áudio-guia narrativo.",
  },
  {
    icon: CaptureIcon,
    title: "Capture e ganhe medalhas",
    text: "A até 70 metros do atrativo, a captura é liberada: toque na coruja, no cenário ilustrado ou pela câmera, e a medalha do lugar é sua.",
  },
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="container-page py-20 sm:py-24">
      <SectionHeading
        eyebrow="Simples assim"
        title="Como funciona"
        description="Três passos para transformar seu passeio numa jornada guiada e gamificada."
      />

      <ol className="mt-14 grid gap-6 md:grid-cols-3">
        {STEPS.map((step, i) => {
          const Icon = step.icon;
          return (
            <Reveal as="li" key={step.title} delay={i * 120}>
              <div className="relative h-full overflow-hidden rounded-2xl bg-white p-7 shadow-card dark:bg-night-card dark:ring-1 dark:ring-white/10">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-5 top-4 select-none font-display text-6xl italic leading-none text-brand-green/[0.10] dark:text-brand-leaf/[0.14]"
                >
                  0{i + 1}
                </span>
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-green/10 text-brand-green dark:bg-brand-leaf/10 dark:text-brand-leaf">
                  <Icon className="h-7 w-7" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-ink dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-2 leading-relaxed text-ink/70 dark:text-slate-300">
                  {step.text}
                </p>
              </div>
            </Reveal>
          );
        })}
      </ol>

      {/* Carrossel de telas do app */}
      <Reveal className="mt-20">
        <h3 className="text-center font-display text-3xl font-semibold tracking-[-0.01em] text-ink dark:text-white sm:text-4xl">
          Veja o app em ação
        </h3>
        <p className="mx-auto mt-3 max-w-xl text-center text-ink/70 dark:text-slate-300">
          Um passeio pelas telas do Luz de Minas — das rotas guiadas às medalhas
          que você captura pelo caminho.
        </p>
        <div className="mt-10">
          <Carousel />
        </div>
      </Reveal>
    </section>
  );
}
