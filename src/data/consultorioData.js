export const CONSULTORIO_INFO = {
  nombre: 'MJ Odontología',
  profesional: 'Od. Majo Corbalán',
  matricula: 'MP: 8476',
  trayectoria: '+17 años transformando sonrisas',
  publico: 'Atención integral a Adultos y Niños',
  direccion: 'Av. San Martín 1965',
  localidad: 'Colonia Caroya, Córdoba',
  codigoPostal: '5221',
  referenciaUbicacion: 'Al frente del sanatorio, al lado de la farmacia',
  whatsappNumero: '543525477127',
  telefonoLegible: '3525 477127',
  instagramHandle: '@mjodontologiamajocorbalan',
  instagramUrl: 'https://www.instagram.com/mjodontologiamajocorbalan/',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Av.+San+Mart%C3%ADn+1965,+Colonia+Caroya,+C%C3%B3rdoba',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Av.+San+Mart%C3%ADn+1965,+Colonia+Caroya,+C%C3%B3rdoba&output=embed',
};

export function buildWhatsAppLink(mensajePersonalizado) {
  const texto =
    mensajePersonalizado ||
    'Hola Majo, te escribo desde la web de MJ Odontología para coordinar un turno.';
  return `https://wa.me/${CONSULTORIO_INFO.whatsappNumero}?text=${encodeURIComponent(texto)}`;
}

export const FRANJAS_ATENCION = [
  {
    id: 'estetica-alineadores',
    numero: '01',
    categoria: 'Estética & Ortodoncia Moderna',
    titulo: 'Alineadores Invisibles y Blanqueamiento',
    resumen:
      'Tratamientos personalizados para alinear tu sonrisa de manera progresiva y recuperar el tono natural de tus dientes sin resignar comodidad en tu día a día.',
    tratamientos: [
      {
        nombre: 'Alineadores Invisibles',
        detalle:
          'Placas transparentes, casi imperceptibles y diseñadas a tu medida. Cómodas, prácticas y removibles para acompañarte en tu rutina diaria.',
      },
      {
        nombre: 'Blanqueamiento Dental en Consultorio',
        detalle:
          'Evaluación previa con guía de color para comparar el tono inicial y aclarar manchas producidas por el mate, café u otros alimentos.',
      },
      {
        nombre: 'Ortodoncia Convencional',
        detalle:
          'Planificación integral teniendo en cuenta tanto la estética de la sonrisa como la función y armonía facial.',
      },
    ],
    mensajeWhatsApp:
      'Hola Majo, me gustaría consultar por una evaluación de ortodoncia / alineadores o blanqueamiento en MJ Odontología.',
  },
  {
    id: 'rehabilitacion-integral',
    numero: '02',
    categoria: 'Rehabilitación & Salud Bucal',
    titulo: 'Implantes, Prótesis y Limpieza Profesional',
    resumen:
      'Una sonrisa cuidada no solo se ve, también se siente. Abordamos cada caso con mirada integral para devolver función, salud y confianza.',
    tratamientos: [
      {
        nombre: 'Implantes y Prótesis Dentales',
        detalle:
          'Soluciones fijas o removibles planificadas a medida para rehabilitar piezas ausentes y recuperar comodidad al hablar y masticar.',
      },
      {
        nombre: 'Limpieza Profesional y Prevención',
        detalle:
          'Remoción de sarro y manchas superficiales junto con diagnóstico preventivo de caries interdentales que no se ven a simple vista.',
      },
      {
        nombre: 'Cuidado Gingival y Controles',
        detalle:
          'Diagnóstico y tratamiento oportuno ante sangrado o inflamación de encías para mantener tejidos sanos a largo plazo.',
      },
    ],
    mensajeWhatsApp:
      'Hola Majo, quisiera coordinar un turno de control / limpieza o consultar por prótesis e implantes.',
  },
  {
    id: 'ninos-ortopedia',
    numero: '03',
    categoria: 'Crecimiento & Familia',
    titulo: 'Odontología Infantil y Ortopedia Maxilar',
    resumen:
      'Acompañamos el crecimiento de los más chicos con paciencia y atención temprana para guiar el desarrollo facial y bucal desde la infancia.',
    tratamientos: [
      {
        nombre: 'Ortopedia Funcional de los Maxilares',
        detalle:
          'Evaluación temprana cuando el niño respira por la boca, pasa mucho tiempo con la boca abierta o presenta labios resecos de forma habitual.',
      },
      {
        nombre: 'Controles Preventivos para Niños',
        detalle:
          'Revisiones periódicas en un ambiente cálido y recién renovado para construir hábitos saludables sin miedos.',
      },
    ],
    mensajeWhatsApp:
      'Hola Majo, me gustaría pedir un turno de control / ortopedia infantil para mi hijo/a.',
  },
];

export const CONSULTAS_FRECUENTES = [
  {
    id: 'mate-manchas',
    etiqueta: 'Estética & Hábitos',
    pregunta: '¿Notás tus dientes más amarillos por el mate o el café?',
    respuesta:
      'El consumo diario de mate y ciertas bebidas puede generar pigmentaciones. Según tu caso, una limpieza profesional remueve las manchas superficiales, mientras que el blanqueamiento en consultorio —controlado con guía de color— aclara el tono dental de forma segura.',
    ctaTexto: 'Consultar por limpieza o blanqueamiento',
    mensajeWhatsApp:
      'Hola Majo, quiero consultar qué opción me recomendás entre limpieza profesional y blanqueamiento.',
  },
  {
    id: 'respiracion-bucal',
    etiqueta: 'Ortopedia Infantil',
    pregunta: '¿Tu hijo respira por la boca o tiene los labios muy resecos?',
    respuesta:
      'Cuando estos signos se repiten, conviene evaluarlos a tiempo en lugar de esperar a que crezca. En consulta analizamos la causa y definimos cómo acompañar su desarrollo mediante ortopedia maxilar.',
    ctaTexto: 'Coordinar evaluación infantil',
    mensajeWhatsApp:
      'Hola Majo, vi la info sobre respiración bucal en niños y quisiera coordinar una evaluación.',
  },
  {
    id: 'encias-caries',
    etiqueta: 'Prevención Clínica',
    pregunta: '¿Te sangran las encías o hace tiempo no hacés un control?',
    respuesta:
      'Existen caries interdentales que no se ven a simple vista y señales gingivales que requieren atención temprana. Un control periódico permite detectarlas a tiempo y cuidar la salud integral de tu boca.',
    ctaTexto: 'Agendar turno de control',
    mensajeWhatsApp:
      'Hola Majo, quisiera agendar un turno para un control odontológico general.',
  },
];