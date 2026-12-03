import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from 'motion/react';
import { ArrowUpRight, Plus, CheckCircle2 } from 'lucide-react';
import { buildWhatsAppLink } from '../data/consultorioData';

/**
 * Constantes compartidas de física de movimiento (Rigor táctil Emil Kowalski)
 */
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];
export const EASE_SNAPPY = [0.22, 1, 0.36, 1];
export const TACTILE_SPRING = {
  type: 'spring',
  stiffness: 450,
  damping: 32,
  mass: 0.8,
};

/**
 * Isotipo Vectorial MJ Odontología (Monograma integrado en silueta dental)
 */
export function MJIsotipo({ className = 'w-11 h-11', strokeColor = 'currentColor' }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Isotipo MJ Odontología"
    >
      {/* Aro exterior del sello */}
      <circle
        cx="60"
        cy="60"
        r="54"
        stroke={strokeColor}
        strokeWidth="3.5"
        strokeOpacity="0.85"
      />
      {/* Trazo continuo M + silueta dental + J */}
      <path
        d="M44 74C38 64 35 51 39 43C42 37 49 38 55 44L60 49L65 44C69 40 73 39 76 41V48"
        stroke={strokeColor}
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M76 55V68C76 76 70 81 63 81C57 81 53 77 52 72"
        stroke={strokeColor}
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Ícono SVG limpio de WhatsApp para botones de conversión
 */
export function WhatsAppIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

/**
 * Ícono SVG propio de Instagram (lucide-react no incluye marcas registradas)
 */
export function InstagramIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

/**
 * IntroLoader Personalizado (1.05s) — Contador 00 -> 17 años + Isotipo MJ
 * Regla estricta: NUNCA bloquea el overflow del body; pointer-events-none para permitir scroll inmediato.
 */
export function IntroLoader() {
  const [visible, setVisible] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 750;
    const target = 17;
    const startTime = performance.now();
    let frameId;

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);

    const hideTimer = setTimeout(() => {
      setVisible(false);
    }, 1050);

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="mj-intro-loader"
          initial={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          className="fixed inset-0 z-50 pointer-events-none flex flex-col justify-between bg-[#4A1D2F] text-[#F7F4EF] px-6 py-8 md:px-12 md:py-12"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#EAE3D9]/75">
              Colonia Caroya · Córdoba
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B89669]">
              MP: 8476
            </span>
          </div>

          <div className="flex flex-col items-center justify-center text-center my-auto">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            >
              <MJIsotipo className="w-16 h-16 md:w-20 md:h-20 mb-5" strokeColor="#B89669" />
            </motion.div>

            <div className="flex items-baseline gap-2 font-editorial text-5xl md:text-7xl tracking-tight text-[#F7F4EF]">
              <span className="tabular-nums">+{String(count).padStart(2, '0')}</span>
              <span className="text-xl md:text-3xl italic text-[#B89669]">años</span>
            </div>

            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#EAE3D9]/80">
              MJ Odontología · Od. Majo Corbalán
            </p>
          </div>

          <div className="w-full h-px bg-[#F7F4EF]/15 overflow-hidden">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
              style={{ transformOrigin: 'left' }}
              className="h-full bg-[#B89669]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Revelado limpio por máscara GPU (sin filter: blur para asegurar 60 FPS en celular)
 */
export function MaskReveal({ children, delay = 0, className = '' }) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '85%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.65, delay, ease: EASE_OUT_EXPO }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * PRIMITIVA 1: ParallaxConsultorioMedia
 * Desplazamiento vertical sutil ligado a useScroll solo en desktop (>= 900px, no táctil).
 * Permite ajustar objectPosition para encuadrar con precisión el foco de cada foto.
 */
export function ParallaxConsultorioMedia({
  src,
  alt,
  caption,
  badge,
  aspectClass = 'aspect-[4/5]',
  objectPosition = 'object-center',
}) {
  const containerRef = useRef(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkViewport = () => {
      const coarse = window.matchMedia('(pointer: coarse)').matches;
      setIsDesktop(window.innerWidth >= 900 && !coarse);
    };
    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const yOffset = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);

  return (
    <figure
      ref={containerRef}
      className={`relative overflow-hidden rounded-xl bg-[#EAE3D9] border border-[#231B1E]/10 ${aspectClass}`}
    >
      {isDesktop ? (
        <motion.img
          src={src}
          alt={alt}
          style={{ y: yOffset, scale: 1.08 }}
          loading="lazy"
          className={`w-full h-full object-cover ${objectPosition} will-change-transform`}
        />
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={`w-full h-full object-cover ${objectPosition}`}
        />
      )}

      {badge && (
        <div className="absolute top-3.5 left-3.5 rounded-full bg-[#F7F4EF]/95 px-3 py-1 border border-[#231B1E]/10">
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#4A1D2F] font-medium">
            {badge}
          </span>
        </div>
      )}

      {caption && (
        <figcaption className="absolute bottom-3.5 left-3.5 right-3.5 rounded-lg bg-[#231B1E]/85 px-3.5 py-2 text-xs text-[#F7F4EF] leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/**
 * PRIMITIVA 2: InteractiveServiceStrip
 * Franjas horizontales apiladas (01, 02, 03) que se despliegan con tactilidad inmediata
 * y preparan el mensaje dinámico de WhatsApp según la especialidad elegida.
 */
export function InteractiveServiceStrip({ franja, isOpen, onToggle }) {
  return (
    <div
      className={`rounded-xl border transition-colors duration-200 ${
        isOpen
          ? 'bg-[#EAE3D9] border-[#4A1D2F]/30'
          : 'bg-[#F7F4EF] border-[#231B1E]/12 hover:border-[#231B1E]/25'
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full text-left px-5 py-6 md:px-8 md:py-7 flex items-start md:items-center justify-between gap-4 cursor-pointer active:scale-[0.995] transition-transform duration-150"
      >
        <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#87663E] font-semibold">
            {franja.numero} / {franja.categoria}
          </span>
          <h3 className="font-editorial text-2xl md:text-3xl text-[#231B1E] tracking-[-0.02em]">
            {franja.titulo}
          </h3>
        </div>

        <span
          className={`shrink-0 w-9 h-9 rounded-full border flex items-center justify-center transition-colors duration-200 ${
            isOpen
              ? 'bg-[#4A1D2F] text-[#F7F4EF] border-[#4A1D2F]'
              : 'bg-transparent text-[#231B1E] border-[#231B1E]/20'
          }`}
        >
          <motion.span
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ duration: 0.2, ease: EASE_SNAPPY }}
            className="flex items-center justify-center"
          >
            <Plus className="w-4 h-4" />
          </motion.span>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="strip-content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-7 md:px-8 md:pb-8 pt-2 border-t border-[#231B1E]/10">
              <p className="text-[#4A3E42] text-sm md:text-base leading-relaxed max-w-[65ch] mb-6">
                {franja.resumen}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-7">
                {franja.tratamientos.map((item) => (
                  <div
                    key={item.nombre}
                    className="rounded-lg bg-[#F7F4EF] p-4 border border-[#231B1E]/10"
                  >
                    <div className="flex items-start gap-2.5 mb-2">
                      <CheckCircle2 className="w-4 h-4 text-[#4A1D2F] shrink-0 mt-0.5" />
                      <h4 className="font-sans font-semibold text-sm text-[#231B1E]">
                        {item.nombre}
                      </h4>
                    </div>
                    <p className="text-xs md:text-sm text-[#4A3E42] leading-relaxed pl-6">
                      {item.detalle}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#73656A]">
                  Atención personalizada · Od. Majo Corbalán
                </span>

                <MagneticConversionPill
                  href={buildWhatsAppLink(franja.mensajeWhatsApp)}
                  variant="borgona"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Consultar por {franja.categoria.split('&')[0].trim()}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </MagneticConversionPill>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * PRIMITIVA 3: MagneticConversionPill
 * Botón píldora de conversión con respuesta táctil inmediata (< 200ms, active:scale-[0.97])
 * y atracción magnética sutil solo en punteros finos (escritorio).
 */
export function MagneticConversionPill({
  href,
  children,
  variant = 'champan',
  className = '',
}) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, TACTILE_SPRING);
  const springY = useSpring(y, TACTILE_SPRING);

  const handleMouseMove = (e) => {
    if (!ref.current || window.matchMedia('(pointer: coarse)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.14);
    y.set((e.clientY - centerY) * 0.14);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const stylesByVariant = {
    champan:
      'bg-[#9E7B4F] hover:bg-[#87663E] text-[#F7F4EF] border border-[#9E7B4F]',
    borgona:
      'bg-[#4A1D2F] hover:bg-[#61273E] text-[#F7F4EF] border border-[#4A1D2F]',
    outline:
      'bg-transparent hover:bg-[#EAE3D9] text-[#231B1E] border border-[#231B1E]/25',
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-full px-5 py-3 text-sm font-semibold tracking-tight transition-colors duration-150 active:scale-[0.97] select-none ${stylesByVariant[variant]} ${className}`}
    >
      {children}
    </motion.a>
  );
}