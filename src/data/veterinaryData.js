export const veterinaryData = {
  name: "Clínica Veterinaria",
  slogan: "Cuidando la salud de tus mascotas con amor y profesionalismo",
  description:
    "Somos una clínica veterinaria comprometida con el bienestar animal, respaldada por especialistas certificados y tecnología moderna.",

  services: [
    {
      id: 1,
      title: "Consulta General",
      description:
        "Evaluación clínica completa para el diagnóstico, prevención y seguimiento de la salud de tu mascota.",
      icon: "consultation",
      themeColor: "primary",
    },
    {
      id: 2,
      title: "Vacunación",
      description:
        "Programas de vacunación personalizados según la edad, especie y estilo de vida.",
      icon: "vaccination",
      themeColor: "secondary",
    },
    {
      id: 3,
      title: "Emergencias 24/7",
      description:
        "Atención inmediata para situaciones críticas, disponible las 24 horas del día.",
      icon: "emergency",
      themeColor: "danger",
    },
    {
      id: 4,
      title: "Cirugías",
      description:
        "Procedimientos quirúrgicos seguros con equipamiento moderno y personal especializado.",
      icon: "surgery",
      themeColor: "primary",
    },
    {
      id: 5,
      title: "Baño y Estética",
      description:
        "Servicios de grooming canino y felino para higiene, estética y bienestar.",
      icon: "grooming",
      themeColor: "secondary",
    },
  ],

  contact: {
    description:
      "Nuestro equipo médico está listo para atender a tu mascota con dedicación y experiencia.",
    phone: "+51 999 888 777",
    email: "contacto@veterinaria.com",
    hours: "Lunes a Domingo: 8:00 a.m. – 9:00 p.m.",
  },

  locations: [
    {
      district: "Santiago de Surco",
      address: "Av. Primavera 1234",
      phone: "+51 987 654 321",
    },
    {
      district: "Chorrillos",
      address: "Av. Huaylas 2345",
      phone: "+51 987 654 322",
    },
    {
      district: "San Juan de Miraflores",
      address: "Av. San Juan 3456",
      phone: "+51 987 654 323",
    },
  ],

  newsletter: {
    title: "Mantente informado",
    description:
      "Recibe consejos veterinarios, promociones exclusivas y novedades directamente en tu correo.",
    placeholder: "Ingresa tu correo electrónico",
    buttonText: "Suscribirme",
    privacyText:
      "Al suscribirte aceptas nuestra política de privacidad. Puedes cancelar cuando desees.",
  },

  footer: {
    copyright:
      "© 2026 Clínica Veterinaria. Todos los derechos reservados.",
    locations:
      "Santiago de Surco • Chorrillos • San Juan de Miraflores",
  },
};

// Usuario administrador por defecto
export const defaultAdmin = {
  id: "admin-001",
  email: "admin@veterinaria.com",
  password: "admin123",
  role: "admin",
  name: "Administrador",
};

