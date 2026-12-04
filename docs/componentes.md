# Componentes

Cada seção da página é um componente em `src/components/`. A ordem de montagem
está em `src/app/page.tsx`.

## Seções (ordem da página)

| # | Componente            | Papel |
|---|-----------------------|-------|
| 1 | `Header.tsx`          | Header fixo (transparente → sólido no scroll), navegação, widget de acessibilidade e CTA "Baixar o app" (→ `#baixar`). Client. |
| 2 | `Hero.tsx`            | Hero com degradê verde, headline, CTAs de loja e mockup do app. |
| 3 | `HowItWorks.tsx`      | "Como funciona" em 3 passos. |
| 4 | `Features.tsx`        | Grid de funcionalidades com ícones. |
| 5 | `Cities.tsx`          | Cidades do circuito (cards). |
| 6 | `Gamification.tsx`    | Captura de atrativos (raio de 70 m, validada no servidor) e quadro de medalhas. |
| 7 | `LocalGuide.tsx`      | Guia Local + CTA "Seja um parceiro" (abre modal com formulário). |
| 8 | `FinalCTA.tsx`        | Faixa final de download. |
| 9 | `Footer.tsx`          | Rodapé: marca, redes sociais e institucional. |

> A antiga seção **"Acessibilidade de verdade"** foi removida da página. A
> acessibilidade continua disponível no **navbar** (widget no `Header`).

## UI / compartilhados

| Componente                 | Papel |
|----------------------------|-------|
| `StoreButtons.tsx`         | Links App Store / Google Play (Hero e CTA final), nova aba. Client. |
| `MagneticButton.tsx`       | Botão/link com efeito magnético (`href` vira link externo). Client. |
| `PartnerForm.tsx`          | Cadastro de parceiros (nome, e-mail, telefone, mensagem) → `POST /api/parceiro`. Client. |
| `AccessibilityControls.tsx`| Widget: tamanho de fonte (A/A+/A++) e alternância claro/escuro. Client. |
| `Reveal.tsx`               | Anima entrada ao entrar na viewport. Client. |
| `SectionHeading.tsx`       | Cabeçalho padrão de seção (eyebrow + título + descrição). |
| `Placeholder.tsx`          | Placeholder visual de imagem (trocar por `next/image`). |
| `Icons.tsx`                | Ícones SVG inline. |
| `Modal.tsx`                | Diálogo modal acessível e reutilizável. Client. |
| `ModalsHost.tsx`           | Host único de modais (parceiro + Termos/Política). Client. |
| `LegalModal.tsx`           | Modal de abas: Termos de Uso e Política de Privacidade. Client. |
| `ModalTrigger.tsx`         | Botão que abre um modal (`openModal`). Client. |
| `Carousel.tsx`             | Carrossel coverflow 3D das telas do app. Client. |
| `BackToTop.tsx`            | Botão flutuante discreto "voltar ao topo". Client. |

## Tema escuro nos componentes

As superfícies claras usam variantes `dark:` do Tailwind (ex.: `dark:bg-night-card`,
`dark:text-slate-300`, `dark:text-brand-leaf` para acentos). Tokens de cor do
modo escuro estão em `tailwind.config.ts` (`night`, `night.card`, `night.soft`,
`brand.sky`).
