import React, { useState } from 'react';
import { Menu, X, MapPin } from 'lucide-react';
import { CONSULTORIO_INFO, buildWhatsAppLink } from '../data/consultorioData';
import { MJIsotipo, WhatsAppIcon } from './ReactBitsPrimitives';

const NAV_LINKS = [
  { label: 'Tratamientos', href: '#tratamientos' },
  { label: 'Consultorio', href: '#consultorio' },
  { label: 'Preguntas Frecuentes', href: '#preguntas' },
  { label: 'Ubicación', href: '#ubicacion' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#F7F4EF]/95 border-b border-[#231B1E]/10">
      <div className="max-w-6xl mx-auto px-5 md:px-8 h-18 flex items-center justify-between gap-4">
        {/* Marca + Matrícula */}
        <a
          href="#"
          className="flex items-center gap-3 group focus:outline-none"
          aria-label="Inicio MJ Odontología"
        >
          <MJIsotipo
            className="w-10 h-10 transition-transform duration-200 group-hover:scale-105"
            strokeColor="#4A1D2F"
          />
          <div className="flex flex-col">
            <span className="font-editorial text-lg font-semibold leading-none text-[#231B1E] tracking-tight">
              {CONSULTORIO_INFO.nombre}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#73656A] mt-1">
              {CONSULTORIO_INFO.profesional} · {CONSULTORIO_INFO.matricula}
            </span>
          </div>
        </a>

        {/* Enlaces Desktop */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Navegación principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#4A3E42] hover:text-[#4A1D2F] transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA Desktop + Toggle Móvil */}
        <div className="flex items-center gap-3">
          <a
            href="#ubicacion"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-[#73656A] hover:text-[#231B1E] px-3 py-2 rounded-full border border-[#231B1E]/10 transition-colors"
          >
            <MapPin className="w-3.5 h-3.5 text-[#9E7B4F]" />
            <span>Colonia Caroya</span>
          </a>

          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#4A1D2F] hover:bg-[#61273E] text-[#F7F4EF] px-4 py-2.5 text-xs md:text-sm font-semibold transition-colors duration-150 active:scale-[0.97]"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Pedir Turno</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg border border-[#231B1E]/15 text-[#231B1E] active:scale-[0.96] transition-transform"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menú Desplegable Móvil */}
      {menuOpen && (
        <nav
          className="lg:hidden bg-[#F7F4EF] border-b border-[#231B1E]/10 px-5 py-5 flex flex-col gap-3"
          aria-label="Navegación móvil"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="py-2 text-base font-medium text-[#231B1E] border-b border-[#231B1E]/8 last:border-none"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 flex items-center justify-between text-xs font-mono text-[#73656A]">
            <span>{CONSULTORIO_INFO.direccion}</span>
            <span>{CONSULTORIO_INFO.telefonoLegible}</span>
          </div>
        </nav>
      )}
    </header>
  );
}