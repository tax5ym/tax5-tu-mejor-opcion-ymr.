
export const appConfig = {
  appName: 'TAX5',
  appSlogan: 'Tu mejor opción',
  mainDescription: 'Servicio de taxi a toda la Gran Caracas. Tarifa única de 5$ a tasa BCV.',
  disclaimer: '(ciertas condiciones aplican)',
  phoneNumber: '584226442817',
  whatsappNumber: '584226442817',
  whatsappMessage: 'Hola, me gustaría pedir un servicio de taxi en carro.',
  motoPhoneNumber: '584226442817',
  motoWhatsappMessage: 'Hola, me gustaría pedir un servicio de moto-taxi.',
  encomiendaPhoneNumber: '584226442817',
  encomiendaWhatsappMessage: 'Hola, me gustaría pedir un servicio de encomienda.',
  shareMessage: 'Usa TAX5 para pedir tu taxi de forma rápida y segura.',
  prizeMessage: 'Has demostrado tu habilidad y completado el desafío. ¡Como premio, aquí tienes un cupón para tu próximo viaje!',
  pricePerKmCar: 0.7,
  pricePerKmMoto: 0.4,
  pricePerKmEncomienda: 0.5,
};

export const usageGuide = [
    {
        id: '1',
        stepNumber: 1,
        title: 'Instala la Aplicación',
        instructionText: 'Añade TAX5 a tu pantalla de inicio para un acceso rápido y directo, como una app nativa.',
    },
    {
        id: '2',
        stepNumber: 2,
        title: 'Pide tu Viaje',
        instructionText: 'Usa el botón "Pedir un Viaje" para contactarnos directamente por llamada o WhatsApp y coordinar tu servicio.',
    },
    {
        id: '3',
        stepNumber: 3,
        title: 'Regístrate como Cliente',
        instructionText: 'Usa el botón "Registrarme" para crear tu perfil. Completar tu registro nos permite ofrecerte un servicio más rápido, seguro y personalizado. Deberás tomarte una selfie y una foto de tu documento.',
    },
    {
        id: '4',
        stepNumber: 4,
        title: 'Calcula tu Tarifa',
        instructionText: 'Usa la calculadora para tener un estimado del costo de tu viaje antes de solicitarlo.',
    },
    {
        id: '5',
        stepNumber: 5,
        title: 'Diviértete y Gana',
        instructionText: 'Visita nuestra sección de juegos. ¡Si ganas, podrías obtener premios para tus próximos viajes!',
    },
    {
        id: '6',
        stepNumber: 6,
        title: 'Consulta las Promociones',
        instructionText: 'No te pierdas nuestras ofertas especiales. Revísalas en la sección "Promociones TAX5".',
    },
    {
        id: '7',
        stepNumber: 7,
        title: 'Personaliza tu Experiencia',
        instructionText: 'Cambia el fondo de pantalla y el color del tema a tu gusto desde los botones en la pantalla principal.',
    },
    {
        id: '8',
        stepNumber: 8,
        title: 'Comparte con Amigos',
        instructionText: 'Usa el botón "Compartir App" para enviar la aplicación a tus contactos a través de un enlace o código QR.',
    },
    {
        id: '9',
        stepNumber: 9,
        title: 'Danos tu Opinión',
        instructionText: 'Tu feedback es valioso. Usa el "Buzón de Sugerencias" para contarnos cómo podemos mejorar.',
    },
    {
        id: '10',
        stepNumber: 10,
        title: 'Síguenos en Redes',
        instructionText: 'Encuéntranos en Instagram, TikTok y Facebook para estar al día con las últimas noticias y promociones.',
    },
];

export const promotions = [
    {
        id: '1',
        title: 'Viaje Inaugural',
        description: 'Disfruta de un 10% de descuento en tu primer viaje con nosotros. ¡Bienvenido a la familia TAX5!',
        discount: '10% OFF',
        validUntil: 'Válido para tu primer viaje',
        code: 'NUEVOTAX5'
    },
    {
        id: '2',
        title: 'Colecciona y Gana',
        description: '¡No olvides pedir tu sticker al conductor al final de cada viaje! Reúne 20 stickers y reclama un obsequio especial de TAX5.',
        discount: 'OBSEQUIO',
        validUntil: 'Acumulativo',
    },
    {
        id: '3',
        title: 'Fines de Semana de Ahorro',
        description: 'Todos los sábados y domingos, obtén un 5% de descuento en todos tus viajes. ¡Sin códigos!',
        discount: '5% OFF',
        validUntil: 'Válido solo fines de semana',
    }
];
