# Coyotes de Costa Rica — Los Guardianes de la Penumbra

Exploración interactiva de la ecología, biogeografía y coexistencia del coyote (*Canis latrans*) en los ecosistemas neotropicales fragmentados de Costa Rica.

## Stack técnico

- **[Vitra CSS Framework](https://github.com/DesvoSoft/Vitra) v1.6.0** — glassmorphism, cinematic effects, motion engine, particle system
- **Tema:** Neon-Organic (`data-theme="neon"`)
- **Zero build:** HTML + CSS + JS vanilla, sin bundlers ni dependencias runtime

## Arquitectura

```
CoyotesCR/
├── index.html              # Entry point — estructura semántica del sitio
├── css/
│   └── coyotes.css         # Estilos propios con @layer cascade (tokens, components, utilities)
├── js/
│   └── init.js             # Inicialización del engine Vitra (theme, particles, reveal, ripple, etc.)
├── research/
│   ├── InvestigacionCoyotes.md   # Documento científico fuente
│   └── integration.md            # Guía de integración del framework Vitra
└── README.md
```

## Secciones

| # | Sección | Efectos Vitra |
|---|---------|---------------|
| 1 | Hero — *El Aullido de la Noche* | `vitra-gradient-bg`, `vitra-noise-overlay`, glow orbs, `vitra-page-enter`, `vitra-text-reveal`, `vitra-border-glow` |
| 2 | Taxonomía y Ecomorfología | `vitra-tilt-card`, `vitra-card-hover`, tabla con `@container` |
| 3 | Filogeografía y Expansión | Timeline con `vitra-stagger`, `vitra-reveal-up`, `@container` responsive |
| 4 | Ecología Trófica y Social | Matriz dietética con `@container trophic`, OKLCH blockquotes, diagrama jerárquico |
| 5 | Mitología vs. Realidad | `vitra-gradient-rotate-slow`, `@container comparison`, badges semánticos |
| 6 | Gobernanza y Protección Legal | Marco normativo SINAC, Ley 7317 |

## Efectos cinemáticos

- **25 partículas** bio-luminiscentes (15 verde esmeralda + 10 naranja neón) con `Vitra.particles.spawn()`
- **Ripple** en todos los botones interactivos (`Vitra.ripple.init()`)
- **Spotlight** magnético en superficies glass (`Vitra.spotlight.init()`)
- **Scroll reveal** con stagger de 120ms (`Vitra.reveal.init()`)
- **Tooltips** con `data-vitra-tooltip` y `aria-describedby` automático
- **Noise overlay** animado sobre fondos gradient mesh
- **3D tilt cards** con perspectiva en hover

## Accesibilidad

- Skip link visible al hacer focus con teclado
- `aria-hidden` en elementos decorativos (orbes, noise, iconos)
- `aria-label` en diagramas y blockquotes
- `aria-describedby` automático vía sistema de tooltips
- `.vitra-sr-only` para lectores de pantalla
- `prefers-reduced-motion` respetado por Vitra a nivel CSS + JS

## Uso

Abrir `index.html` en cualquier navegador moderno. No requiere compilación ni servidor.

## Autoría

- **Investigación:** Compendio científico sobre *Canis latrans* en Costa Rica
- **Framework:** [Vitra CSS](https://github.com/DesvoSoft/Vitra) por DesvoSoft
- **Desarrollo:** [KathaMonge](https://github.com/KathaMonge)
