"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Placeholder from "./Placeholder";

/**
 * Telas reais do app exibidas no carrossel, em ordem de narrativa:
 * descobrir → percorrer → viver a cidade → colecionar → seu espaço.
 * A tela inicial (/inicio.jpeg) fica de fora por já ser o mockup do Hero.
 */
const SLIDES = [
  { src: "/rotas.jpeg", label: "screenshot-rotas", caption: "Destinos turísticos por macrorregião" },
  { src: "/audio.jpeg", label: "screenshot-audioguia", caption: "Áudio-guia e história de cada atrativo" },
  { src: "/caminhadas.jpeg", label: "screenshot-caminhadas", caption: "Percursos de corrida e caminhada" },
  { src: "/eventos.jpeg", label: "screenshot-eventos", caption: "Manifestações culturais por cidade" },
  { src: "/guia.jpeg", label: "screenshot-guia-local", caption: "Guia Local com serviços úteis" },
  { src: "/medalhas.jpeg", label: "screenshot-medalhas", caption: "Quadro de medalhas e conquistas" },
  { src: "/perfil.jpeg", label: "screenshot-perfil", caption: "Seu perfil e progresso nas rotas" },
  { src: "/menu.jpeg", label: "screenshot-menu", caption: "Tudo a um toque no menu" },
];

const AUTOPLAY_MS = 3500;

/**
 * Carrossel "coverflow" 3D — autorrotativo, com profundidade e rotação suave,
 * dando a sensação de uma galeria em movimento (obra de arte).
 * Acessível: setas, indicadores, navegação por teclado e pausa no hover/foco.
 * Respeita prefers-reduced-motion (sem autoplay).
 */
export default function Carousel() {
  const n = SLIDES.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const regionRef = useRef<HTMLDivElement>(null);

  const go = useCallback(
    (dir: number) => setActive((a) => (a + dir + n) % n),
    [n]
  );
  const goTo = useCallback((i: number) => setActive(((i % n) + n) % n), [n]);

  // Autoplay (desativado se o usuário prefere menos movimento)
  useEffect(() => {
    if (paused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const id = setInterval(() => go(1), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, go]);

  // Calcula o deslocamento "circular" mais curto entre o slide e o ativo
  const offsetOf = (i: number) => {
    let off = i - active;
    if (off > n / 2) off -= n;
    if (off < -n / 2) off += n;
    return off;
  };

  const styleFor = (off: number) => {
    const abs = Math.abs(off);
    // Base centraliza o slide no palco; o coverflow é aplicado em seguida.
    // (precisa estar no transform inline, senão sobrescreveria as classes utilitárias)
    const center = "translate(-50%, -50%)";
    if (abs > 2) {
      return {
        transform: `${center} translateX(${off > 0 ? 160 : -160}%) scale(0.5)`,
        opacity: 0,
        zIndex: 0,
        pointerEvents: "none" as const,
      };
    }
    const translate = off * 52; // % de deslocamento lateral
    const rotate = off * -22; // graus de rotação em Y (efeito coverflow)
    const scale = 1 - abs * 0.16;
    const opacity = off === 0 ? 1 : abs === 1 ? 0.7 : 0.35;
    return {
      transform: `${center} translateX(${translate}%) rotateY(${rotate}deg) scale(${scale})`,
      opacity,
      zIndex: 30 - abs,
    };
  };

  return (
    <div
      ref={regionRef}
      role="group"
      aria-roledescription="carrossel"
      aria-label="Telas do app Luz de Minas"
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
    >
      {/* Brilho quente atrás do palco (mesma luz do hero) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[46%] -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-orange/15 blur-3xl"
      />

      {/* Palco 3D — overflow-hidden recorta as "asas" laterais e evita
          rolagem horizontal em telas pequenas */}
      <div
        className="relative mx-auto h-[480px] w-full max-w-3xl overflow-hidden [perspective:1200px] sm:h-[540px]"
        aria-live="polite"
      >
        {SLIDES.map((slide, i) => {
          const off = offsetOf(i);
          const isActive = off === 0;
          return (
            <div
              key={slide.label}
              className="absolute left-1/2 top-1/2 transition-all duration-700 ease-out [transform-style:preserve-3d]"
              style={styleFor(off)}
              aria-hidden={!isActive}
            >
              <button
                type="button"
                tabIndex={isActive ? 0 : -1}
                onClick={() => (isActive ? undefined : goTo(i))}
                aria-label={
                  isActive ? slide.caption : `Ir para: ${slide.caption}`
                }
                className="block cursor-pointer rounded-[2.2rem] outline-none focus-visible:ring-4 focus-visible:ring-brand-orange/60"
              >
                {/* Moldura de celular */}
                <div className="w-[210px] rounded-[2.2rem] border-[9px] border-black/80 bg-black shadow-2xl sm:w-[235px]">
                  <Placeholder
                    label={slide.label}
                    src={slide.src}
                    alt={`Tela do app: ${slide.caption}`}
                    variant="screenshot"
                    className="aspect-[9/19] rounded-[1.6rem]"
                    sizes="235px"
                  />
                </div>
              </button>
            </div>
          );
        })}
      </div>

      {/* Contador + legenda do slide ativo */}
      <div className="mt-3 flex items-center justify-center gap-3">
        <span className="font-display text-sm italic tabular-nums text-brand-orange">
          {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
        </span>
        <span className="h-3 w-px bg-ink/20 dark:bg-white/20" aria-hidden="true" />
        <p className="text-sm font-semibold text-ink/70 dark:text-slate-300">
          {SLIDES[active].caption}
        </p>
      </div>

      {/* Controles */}
      <div className="mt-4 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Slide anterior"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-green shadow-card transition hover:bg-brand-green hover:text-white dark:bg-night-card dark:text-brand-leaf dark:ring-1 dark:ring-white/10"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* Indicadores */}
        <div className="flex items-center gap-2" role="tablist" aria-label="Selecionar slide">
          {SLIDES.map((slide, i) => (
            <button
              key={slide.label}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={slide.caption}
              onClick={() => goTo(i)}
              className={`h-2.5 rounded-full transition-all ${
                i === active
                  ? "w-6 bg-brand-orange"
                  : "w-2.5 bg-brand-green/25 hover:bg-brand-green/50 dark:bg-white/25 dark:hover:bg-white/50"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Próximo slide"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-green shadow-card transition hover:bg-brand-green hover:text-white dark:bg-night-card dark:text-brand-leaf dark:ring-1 dark:ring-white/10"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
