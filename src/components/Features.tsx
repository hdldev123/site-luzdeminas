import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import {
  RouteIcon,
  AudioIcon,
  CaptureIcon,
  MedalIcon,
  DownloadIcon,
  TagIcon,
  CultureIcon,
  WaterfallIcon,
  HeartPulseIcon,
  BellIcon,
  AccessibilityIcon,
} from "./Icons";

// Card-líder + 10 recursos = 12 células: fecha as linhas tanto no grid de 2
// quanto no de 3 colunas. Ao incluir ou tirar um item, mantenha essa conta.
const FEATURES = [
  {
    icon: RouteIcon,
    title: "Rotas guiadas por 52 atrativos",
    text: "Cataguases, Itamarati de Minas e Leopoldina/Piacatuba em roteiros curados por macrorregião, com os atrativos na ordem sugerida — a espinha dorsal de toda a experiência.",
  },
  {
    icon: AudioIcon,
    title: "Áudio-guia narrativo",
    text: "Fotos, história e a narração de cada atrativo enquanto você caminha — como ter um guia no bolso.",
  },
  {
    icon: CaptureIcon,
    title: "Captura de atrativos",
    text: "Chegue a até 70 m e capture a medalha do lugar no cenário ilustrado da cidade ou pela câmera. A validação é feita nos nossos servidores: é preciso estar lá de verdade.",
  },
  {
    icon: MedalIcon,
    title: "Quadro de medalhas",
    text: "Cada atrativo tem arte própria. Suba de bronze a diamante, acumule pontos e compartilhe a medalha nos Stories ou no WhatsApp.",
  },
  {
    icon: DownloadIcon,
    title: "Funciona offline",
    text: "Baixe a rota antes de sair: textos, fotos, áudios e trajetos ficam no celular para o passeio sem internet.",
  },
  {
    icon: TagIcon,
    title: "Guia Local com cupons",
    text: "Serviços, restaurantes, hotéis, lojas, postos e farmácias com “Como Chegar”, WhatsApp e cupons nos parceiros em destaque.",
  },
  {
    icon: CultureIcon,
    title: "Manifestações culturais",
    text: "Festas e tradições de cada cidade, com galeria de fotos, história e avaliações de quem já foi.",
  },
  {
    icon: WaterfallIcon,
    title: "Cachoeiras regionais",
    text: "Cachoeiras de cidades vizinhas reunidas numa só lista, com a rota de carro pelo Google Maps e avaliações.",
  },
  {
    icon: HeartPulseIcon,
    title: "Saúde e bem-estar",
    text: "Percursos de corrida e caminhada por cidade, que abrem no seu app de mapas, e seus passos e calorias pelo Health Connect.",
  },
  {
    icon: BellIcon,
    title: "Avisos da sua cidade",
    text: "Notificações de eventos e novidades do circuito. Você escolhe o que quer receber nas Configurações.",
  },
  {
    icon: AccessibilityIcon,
    title: "Acessibilidade de verdade",
    text: "Alto contraste e ajuste do tamanho da fonte em todo o app, para todo mundo aproveitar o passeio.",
  },
];

export default function Features() {
  return (
    <section
      id="funcionalidades"
      className="bg-white py-20 dark:bg-night-soft sm:py-24"
    >
      <div className="container-page">
        <SectionHeading
          eyebrow="Tudo num só app"
          title="Funcionalidades pensadas para explorar"
          description="Do primeiro atrativo à última medalha, cada recurso aproxima você da história viva da Zona da Mata."
        />

        {/* Grid assimétrico: o primeiro recurso é o card-líder, escuro e
            maior — quebra a uniformidade de template. */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => {
            const Icon = feature.icon;
            const lead = i === 0;
            return (
              <Reveal
                key={feature.title}
                delay={(i % 3) * 100}
                className={lead ? "sm:col-span-2" : ""}
              >
                {lead ? (
                  <article className="relative h-full overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-brand-dark to-brand-darker p-8 text-white shadow-soft sm:p-10">
                    <div aria-hidden="true" className="grain-overlay absolute inset-0" />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-orange/20 blur-3xl"
                    />
                    <div className="relative">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-orange text-white">
                        <Icon className="h-6 w-6" />
                      </span>
                      <h3 className="mt-6 font-display text-2xl font-semibold tracking-[-0.01em] sm:text-3xl">
                        {feature.title}
                      </h3>
                      <p className="mt-3 max-w-lg leading-relaxed text-white/80">
                        {feature.text}
                      </p>
                    </div>
                  </article>
                ) : (
                  <article className="group h-full rounded-[1.5rem] border border-transparent bg-surface p-7 transition duration-300 hover:-translate-y-1 hover:border-brand-green/20 hover:shadow-card dark:border-white/10 dark:bg-night-card dark:hover:border-brand-leaf/30">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-orange/12 text-brand-orange transition group-hover:bg-brand-orange group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-5 text-lg font-bold text-ink dark:text-white">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-ink/70 dark:text-slate-300">
                      {feature.text}
                    </p>
                  </article>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
