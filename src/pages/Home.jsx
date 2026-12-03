import React, { useState } from 'react';
import { MapPin, Clock, ShieldCheck, ArrowUpRight, Sparkles } from 'lucide-react';
import {
  CONSULTORIO_INFO,
  FRANJAS_ATENCION,
  CONSULTAS_FRECUENTES,
  buildWhatsAppLink,
} from '../data/consultorioData';
import {
  MaskReveal,
  ParallaxConsultorioMedia,
  InteractiveServiceStrip,
  MagneticConversionPill,
  WhatsAppIcon,
  InstagramIcon,
} from '../components/ReactBitsPrimitives';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Home() {
  // La primera franja arranca abierta para mostrar valor inmediato sin clics extra
  const [openFranjaId, setOpenFranjaId] = useState(FRANJAS_ATENCION[0].id);

  const handleToggleFranja = (id) => {
    setOpenFranjaId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EF] text-[#231B1E]">
      <Navbar />

      <main className="flex-1">
        {/* HERO — Tarjeta de Identidad Arquitectónica + Imagen Clínica Luminosa */}
        <section className="pt-8 pb-16 md:pt-14 md:pb-24 px-5 md:px-8 border-b border-[#231B1E]/10">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Columna Izquierda: Propuesta de Valor & Conversión */}
              <div className="lg:col-span-6 flex flex-col items-start">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#EAE3D9] px-3.5 py-1.5 border border-[#231B1E]/10 mb-6">
                  <span className="w-2 h-2 rounded-full bg-[#4A1D2F]" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#4A1D2F] font-medium">
                    {CONSULTORIO_INFO.trayectoria}
                  </span>
                </div>

                <MaskReveal>
                  <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.06] tracking-[-0.03em] text-[#231B1E]">
                    Odontología estética y familiar en el corazón de Colonia Caroya.
                  </h1>
                </MaskReveal>

                <p className="mt-5 text-base md:text-lg text-[#4A3E42] leading-relaxed max-w-[58ch]">
                  En <strong className="font-semibold text-[#231B1E]">MJ Odontología</strong>{' '}
                  combinamos más de 17 años de trayectoria con un espacio completamente renovado
                  para cuidar la sonrisa de adultos y niños con una mirada integral y cercana.
                </p>

                {/* Botones de Acción */}
                <div className="mt-8 flex flex-wrap items-center gap-3.5 w-full sm:w-auto">
                  <MagneticConversionPill
                    href={buildWhatsAppLink()}
                    variant="champan"
                    className="w-full sm:w-auto"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Coordinar turno por WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </MagneticConversionPill>

                  <a
                    href="#tratamientos"
                    className="w-full sm:w-auto inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold text-[#231B1E] border border-[#231B1E]/20 hover:bg-[#EAE3D9] transition-colors duration-150 active:scale-[0.97]"
                  >
                    Ver tratamientos
                  </a>
                </div>

                {/* Franja de Datos Esenciales */}
                <div className="mt-10 pt-6 border-t border-[#231B1E]/12 w-full grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#73656A]">
                      Profesional
                    </p>
                    <p className="text-sm font-semibold text-[#231B1E] mt-1">
                      {CONSULTORIO_INFO.profesional}
                    </p>
                    <p className="font-mono text-xs text-[#87663E]">{CONSULTORIO_INFO.matricula}</p>
                  </div>

                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#73656A]">
                      Pacientes
                    </p>
                    <p className="text-sm font-semibold text-[#231B1E] mt-1">Adultos y Niños</p>
                    <p className="text-xs text-[#4A3E42]">Atención personalizada</p>
                  </div>

                  <div className="col-span-2 sm:col-span-1">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#73656A]">
                      Dirección
                    </p>
                    <p className="text-sm font-semibold text-[#231B1E] mt-1">
                      {CONSULTORIO_INFO.direccion}
                    </p>
                    <p className="text-xs text-[#4A3E42]">Frente al sanatorio</p>
                  </div>
                </div>
              </div>

              {/* Columna Derecha: Fotografía Odontológica Limpia */}
              <div className="lg:col-span-6">
                <ParallaxConsultorioMedia
                  src="/images/hero-odontologia.jpg"
                  alt="Atención odontológica estética y familiar en MJ Odontología, Colonia Caroya"
                  badge="Av. San Martín 1965 · Colonia Caroya"
                  caption="Consultorio renovado: al frente del sanatorio, al lado de la farmacia."
                  aspectClass="aspect-[4/4] sm:aspect-[4/3] lg:aspect-[4/4]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECCIÓN 2 — Recorrido de Experiencia en Consultorio (3 Franjas Horizontales Apiladas) */}
        <section id="tratamientos" className="py-16 md:py-24 px-5 md:px-8 scroll-mt-20">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#87663E] mb-3">
                  Especialidades & Enfoque Clínico
                </p>
                <MaskReveal>
                  <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.025em] text-[#231B1E]">
                    Tratamientos pensados para vos
                  </h2>
                </MaskReveal>
              </div>
              <p className="text-sm md:text-base text-[#4A3E42] max-w-[44ch] leading-relaxed">
                Seleccioná un área para conocer cómo trabajamos y enviarnos tu consulta directa con
                el motivo prearmado.
              </p>
            </div>

            <div className="space-y-4">
              {FRANJAS_ATENCION.map((franja) => (
                <InteractiveServiceStrip
                  key={franja.id}
                  franja={franja}
                  isOpen={openFranjaId === franja.id}
                  onToggle={() => handleToggleFranja(franja.id)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* SECCIÓN 3 — Calidez Clínica & Armonía Facial (2 Fotografías Reales en Contraste Asimétrico) */}
        <section
          id="consultorio"
          className="py-16 md:py-24 px-5 md:px-8 bg-[#EAE3D9] border-y border-[#231B1E]/10 scroll-mt-20"
        >
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Galería Asimétrica de 2 Fotos Reales */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <ParallaxConsultorioMedia
                  src="/images/atencion.jpg"
                  alt="Od. Majo Corbalán realizando atención odontológica en consultorio"
                  badge="Atención Profesional"
                  aspectClass="aspect-[3/4]"
                />
                <div className="sm:mt-10">
                  <ParallaxConsultorioMedia
                    src="/images/sonrisa-espejo.jpg"
                    alt="Paciente observando el resultado de su sonrisa en espejo dental"
                    badge="Armonía & Función"
                    aspectClass="aspect-[3/4]"
                  />
                </div>
              </div>

              {/* Narrativa Clínica */}
              <div className="lg:col-span-5">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#4A1D2F] mb-3">
                  Sobre MJ Odontología
                </p>

                <MaskReveal>
                  <h2 className="font-editorial text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#231B1E] leading-[1.12]">
                    Una sonrisa bonita es mucho más que estética.
                  </h2>
                </MaskReveal>

                <p className="mt-5 text-sm md:text-base text-[#4A3E42] leading-relaxed">
                  Trabajamos teniendo en cuenta la{' '}
                  <strong className="font-semibold text-[#231B1E]">
                    armonía facial y la función
                  </strong>
                  , acompañando cada etapa desde la prevención infantil hasta la rehabilitación
                  estética en adultos.
                </p>

                <p className="mt-4 text-sm md:text-base text-[#4A3E42] leading-relaxed">
                  Seguimos en el lugar de siempre desde hace más de 17 años, ahora con un
                  consultorio completamente renovado para que tu experiencia sea más cómoda y
                  tranquila.
                </p>

                <div className="mt-7 space-y-3 pt-6 border-t border-[#231B1E]/12">
                  <div className="flex items-center gap-3 text-sm text-[#231B1E]">
                    <ShieldCheck className="w-4 h-4 text-[#4A1D2F] shrink-0" />
                    <span>Od. Majo Corbalán · Matrícula Profesional 8476</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-[#231B1E]">
                    <Sparkles className="w-4 h-4 text-[#87663E] shrink-0" />
                    <span>Guía de color en blanqueamiento y alineadores a medida</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-[#231B1E]">
                    <Clock className="w-4 h-4 text-[#4A1D2F] shrink-0" />
                    <span>Turnos programados con atención personalizada</span>
                  </div>
                </div>

                <div className="mt-8">
                  <MagneticConversionPill
                    href={buildWhatsAppLink(
                      'Hola Majo, me gustaría coordinar una primera consulta de evaluación.'
                    )}
                    variant="borgona"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Agendar evaluación</span>
                  </MagneticConversionPill>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECCIÓN 4 — Tu Primera Visita & Señales Frecuentes */}
        <section id="preguntas" className="py-16 md:py-24 px-5 md:px-8 scroll-mt-20">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-2xl mb-10 md:mb-12">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#87663E] mb-3">
                Prevención & Cuidado Diario
              </p>
              <MaskReveal>
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#231B1E]">
                  Motivos frecuentes de consulta
                </h2>
              </MaskReveal>
              <p className="mt-3 text-sm md:text-base text-[#4A3E42] leading-relaxed">
                Pequeñas señales cotidianas que conviene evaluar a tiempo en consultorio.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CONSULTAS_FRECUENTES.map((item, idx) => (
                <article
                  key={item.id}
                  className="rounded-xl bg-[#EAE3D9]/65 border border-[#231B1E]/10 p-6 md:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#87663E] font-semibold">
                        0{idx + 1} · {item.etiqueta}
                      </span>
                    </div>

                    <h3 className="font-editorial text-xl md:text-2xl font-semibold text-[#231B1E] leading-snug mb-3">
                      {item.pregunta}
                    </h3>

                    <p className="text-sm text-[#4A3E42] leading-relaxed">{item.respuesta}</p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#231B1E]/10">
                    <a
                      href={buildWhatsAppLink(item.mensajeWhatsApp)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#4A1D2F] hover:text-[#87663E] transition-colors"
                    >
                      <span>{item.ctaTexto}</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECCIÓN 5 — Ubicación en Colonia Caroya & Mapa Interactivo */}
        <section
          id="ubicacion"
          className="py-16 md:py-24 px-5 md:px-8 bg-[#EAE3D9] border-t border-[#231B1E]/10 scroll-mt-20"
        >
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Tarjeta de Ubicación */}
              <div className="lg:col-span-5 rounded-xl bg-[#4A1D2F] text-[#F7F4EF] p-7 md:p-9 flex flex-col justify-between">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B89669] mb-3">
                    Dónde encontrarnos
                  </p>
                  <h2 className="font-editorial text-3xl md:text-4xl font-semibold tracking-tight text-[#F7F4EF]">
                    {CONSULTORIO_INFO.direccion}
                  </h2>
                  <p className="text-base text-[#EAE3D9] mt-1">
                    {CONSULTORIO_INFO.localidad} (CP {CONSULTORIO_INFO.codigoPostal})
                  </p>

                  <div className="mt-6 rounded-lg bg-[#2A0F1A]/60 border border-[#F7F4EF]/12 p-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-[#B89669] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-semibold text-[#F7F4EF]">
                          Referencia directa
                        </p>
                        <p className="text-sm text-[#EAE3D9]/85 mt-0.5">
                          {CONSULTORIO_INFO.referenciaUbicacion}.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[#F7F4EF]/15 space-y-3">
                  <MagneticConversionPill
                    href={buildWhatsAppLink()}
                    variant="champan"
                    className="w-full"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>WhatsApp: {CONSULTORIO_INFO.telefonoLegible}</span>
                  </MagneticConversionPill>

                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={CONSULTORIO_INFO.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#F7F4EF]/25 hover:border-[#B89669] px-4 py-2.5 text-xs font-semibold text-[#F7F4EF] transition-colors active:scale-[0.97]"
                    >
                      <span>Abrir en Maps</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>

                    <a
                      href={CONSULTORIO_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#F7F4EF]/25 hover:border-[#B89669] px-4 py-2.5 text-xs font-semibold text-[#F7F4EF] transition-colors active:scale-[0.97]"
                    >
                      <InstagramIcon className="w-3.5 h-3.5 text-[#B89669]" />
                      <span>Instagram</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Embed de Google Maps */}
              <div className="lg:col-span-7 min-h-[320px] md:min-h-[400px] rounded-xl overflow-hidden border border-[#231B1E]/15 bg-[#F7F4EF]">
                <iframe
                  title="Ubicación MJ Odontología — Av. San Martín 1965, Colonia Caroya"
                  src={CONSULTORIO_INFO.googleMapsEmbedUrl}
                  className="w-full h-full min-h-[320px] md:min-h-[400px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}