import React from 'react';
import { MapPin, Phone, ArrowUpRight } from 'lucide-react';
import { CONSULTORIO_INFO, buildWhatsAppLink } from '../data/consultorioData';
import { MJIsotipo, InstagramIcon, WhatsAppIcon } from './ReactBitsPrimitives';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#2A0F1A] text-[#F7F4EF] border-t border-[#F7F4EF]/10">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#F7F4EF]/12">
          {/* Columna Identidad */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5 mb-4">
              <MJIsotipo className="w-12 h-12" strokeColor="#B89669" />
              <div>
                <p className="font-editorial text-2xl font-semibold text-[#F7F4EF]">
                  {CONSULTORIO_INFO.nombre}
                </p>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#B89669]">
                  {CONSULTORIO_INFO.profesional} · {CONSULTORIO_INFO.matricula}
                </p>
              </div>
            </div>
            <p className="text-sm text-[#EAE3D9]/80 leading-relaxed max-w-[42ch] mt-4">
              Más de 17 años acompañando la salud bucal y la estética de la sonrisa en adultos y
              niños en Colonia Caroya.
            </p>
          </div>

          {/* Columna Dirección */}
          <div className="md:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B89669] mb-4">
              Consultorio
            </p>
            <ul className="space-y-3 text-sm text-[#EAE3D9]/90">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B89669] shrink-0 mt-0.5" />
                <span>
                  {CONSULTORIO_INFO.direccion}, {CONSULTORIO_INFO.localidad} (CP{' '}
                  {CONSULTORIO_INFO.codigoPostal})
                  <span className="block text-xs text-[#EAE3D9]/65 mt-0.5">
                    {CONSULTORIO_INFO.referenciaUbicacion}
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#B89669] shrink-0" />
                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono hover:text-[#B89669] transition-colors"
                >
                  {CONSULTORIO_INFO.telefonoLegible}
                </a>
              </li>
            </ul>
          </div>

          {/* Columna Acciones Directas */}
          <div className="md:col-span-3 flex flex-col items-start md:items-end justify-between">
            <div className="w-full md:w-auto">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B89669] mb-4 md:text-right">
                Turnos y Redes
              </p>
              <div className="flex flex-col gap-2.5">
                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#9E7B4F] hover:bg-[#87663E] text-[#F7F4EF] px-5 py-2.5 text-sm font-semibold transition-colors active:scale-[0.97]"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Escribir por WhatsApp</span>
                </a>
                <a
                  href={CONSULTORIO_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F7F4EF]/20 hover:border-[#B89669] text-[#EAE3D9] px-5 py-2.5 text-xs font-mono transition-colors active:scale-[0.97]"
                >
                  <InstagramIcon className="w-4 h-4 text-[#B89669]" />
                  <span>{CONSULTORIO_INFO.instagramHandle}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#EAE3D9]/60">
          <p>
            © {year} {CONSULTORIO_INFO.nombre}. Todos los derechos reservados.
          </p>
          <p className="font-mono text-[11px]">
            Av. San Martín 1965 · Colonia Caroya, Córdoba
          </p>
        </div>
      </div>
    </footer>
  );
}