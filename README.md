# 🏥 Sistema de Clínica Veterinaria

Sistema completo de gestión de citas veterinarias desarrollado con React + Vite, JavaScript y TailwindCSS. Incluye funcionalidades de registro de usuarios, gestión de mascotas, agendamiento de citas y panel administrativo.

## 🚀 Características

### Para Usuarios

- ✅ Registro de cuenta con datos del dueño y mascota
- ✅ Inicio de sesión
- ✅ Agendamiento de citas veterinarias
- ✅ Selección de veterinario y horario
- ✅ Visualización de citas programadas
- ✅ Cancelación de citas

### Para Administradores

- ✅ Panel de administración completo
- ✅ Vista de todas las citas
- ✅ Gestión de estados de citas (confirmar, completar, cancelar)
- ✅ Visualización de usuarios registrados
- ✅ Estadísticas en tiempo real
- ✅ Gestión de información de mascotas

### Funcionalidades Técnicas

- 💾 Almacenamiento en LocalStorage
- 🔐 Sistema de autenticación
- 📱 Diseño responsivo
- 🎨 Interfaz moderna con TailwindCSS
- ⚡ Transiciones y animaciones suaves
- 🔄 Actualización en tiempo real

## 📦 Instalación

- **Clonar o descargar el proyecto**

Puedes clonar el repositorio con:

```bash
git clone https://github.com/rnicolasmr1998/veterinary_clinic.gitgit init
```

- **Instalar dependencias**

```bash
cd veterinary-clinic
npm install
```

- **Ejecutar el proyecto**

```bash
npm run dev
```

- **Abrir en el navegador**

```bash
http://localhost:5173
```

## 🔑 Credenciales de Acceso

### Administrador

```bash
Email: admin@veterinaria.com
Contraseña: admin123
```

### Usuarios

Los usuarios deben registrarse a través del formulario de registro.

## 📁 Estructura del Proyecto

```bash
src/
├── assets/
│   ├── images/            # Imágenes del proyecto
│   └── styles/            # Estilos globales (TailwindCSS)
├── components/
│   ├── common/            # Componentes reutilizables
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   └── Section.jsx
│   ├── layout/            # Componentes de layout
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   └── Container.jsx
│   ├── veterinary/        # Componentes de la veterinaria
│   │   ├── HeroSection.jsx
│   │   ├── ServicesGrid.jsx
│   │   ├── ServiceCard.jsx
│   │   ├── ContactSection.jsx
│   │   └── SocialMedia.jsx
│   ├── auth/              # Componentes de autenticación
│   │   ├── LoginForm.jsx
│   │   └── RegisterForm.jsx
│   └── appointments/      # Componentes de citas
│       ├── AppointmentForm.jsx
│       ├── AppointmentList.jsx
│       └── AdminPanel.jsx
├── context/
│   └── AuthContext.jsx    # Contexto de autenticación
├── hooks/
│   └── useWindowSize.js   # Hook personalizado
├── data/
│   └── veterinaryData.js  # Datos de la aplicación
├── pages/
│   ├── HomePage.jsx
│   └── ServicesPage.jsx
├── utils/
│   └── constants.js       # Constantes de la aplicación
├── App.jsx                # Componente principal
└── main.jsx               # Punto de entrada
```

## 🎯 Flujos de Usuario

### Registro de Usuario

1. Completar datos personales (nombre, email, contraseña, teléfono)
2. Ingresar datos básicos de la mascota (nombre, especie)
3. Información médica completa se llena después de la primera cita

### Agendar Cita

1. Seleccionar mascota
2. Elegir tipo de servicio (Consulta, Vacunación, Emergencia)
3. Seleccionar veterinario
4. Elegir fecha y hora
5. Agregar motivo de consulta (opcional)

### Panel Administrativo

1. Ver estadísticas generales
2. Gestionar citas (confirmar, completar, cancelar)
3. Ver lista de usuarios y sus mascotas
4. Filtrar por estado de cita

## 💾 Almacenamiento LocalStorage

El sistema utiliza las siguientes claves en LocalStorage:

- `veterinary_users` - Usuarios registrados
- `veterinary_appointments` - Citas agendadas
- `veterinary_pets` - Mascotas registradas
- `veterinary_current_user` - Usuario actual en sesión

## 🎨 Servicios Disponibles

1. **Consulta General** 🏥
   - Atención veterinaria preventiva
   - Diagnóstico cuando la mascota no se siente bien

2. **Vacunación** 💉
   - Plan de vacunación completo
   - Específico según la edad de la mascota

3. **Emergencias** 🚑
   - Atención médica de urgencia
   - Disponible 24 horas

## 👨‍⚕️ Veterinarios

- Dr. Carlos Mendoza - Medicina General
- Dra. Ana García - Cirugía
- Dr. Luis Torres - Dermatología
- Dra. María Rodríguez - Medicina Interna

## 🕐 Horarios Disponibles

- Mañana: 08:00 - 12:00
- Tarde: 14:00 - 18:00

## 🛠️ Tecnologías Utilizadas

- **React 18** - Biblioteca de interfaz de usuario
- **Vite** - Build tool y dev server
- **React Router DOM** - Navegación
- **TailwindCSS** - Framework de CSS
- **LocalStorage** - Persistencia de datos

## 📝 Notas Importantes

- Los datos se almacenan localmente en el navegador
- Limpiar el LocalStorage borrará todos los datos
- Las citas no se pueden agendar en fechas pasadas
- Solo el administrador puede cambiar el estado de las citas
- Los usuarios pueden cancelar sus propias citas pendientes

## 🔄 Próximas Mejoras Sugeridas

- Integración con backend real
- Sistema de notificaciones
- Historial médico completo de mascotas
- Recordatorios de citas por email
- Chat en tiempo real
- Sistema de pagos
- Generación de recetas médicas
- Galería de imágenes de mascotas

## 📄 Licencia

Proyecto educativo para curso de React - Nivel básico/intermedio

---

Desarrollado con ❤️ para el cuidado de tus mascotas 🐕🐈
