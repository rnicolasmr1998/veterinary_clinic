# 📚 Guía de Desarrollo - Clínica Veterinaria

## 🎓 Conceptos de React Aplicados

### 1. Componentes Funcionales

Todos los componentes utilizan funciones en lugar de clases:

```javascript
const Button = ({ children, variant, onClick }) => {
  // Lógica del componente
  return <button>...</button>
}
```

### 2. Hooks Utilizados

#### useState

Para manejar el estado local:

```javascript
const [email, setEmail] = useState('');
const [appointments, setAppointments] = useState([]);
```

#### useEffect

Para efectos secundarios y ciclo de vida:

```javascript
useEffect(() => {
  loadAppointments();
}, [currentUser]);
```

#### useContext

Para compartir estado global (autenticación):

```javascript
const { currentUser, login, logout } = useAuth();
```

#### useNavigate

Para navegación programática:

```javascript
const navigate = useNavigate();
navigate('/admin');
```

### 3. Context API

Sistema de autenticación global con `AuthContext.jsx`:

- Manejo de usuario actual
- Funciones de login/logout/registro
- Verificación de roles (admin/user)

### 4. React Router

Navegación entre páginas:

```javascript
<Routes>
  <Route path="/" element={<HomePage />} />
  <Route path="/login" element={<LoginForm />} />
</Routes>
```

### 5. Formularios Controlados

Inputs sincronizados con el estado:

```javascript
<input
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>
```

## 💾 LocalStorage - Estructura de Datos

### Usuarios (veterinary_users)

```javascript
{
  id: "user-1234567890",
  name: "Juan Pérez",
  email: "juan@email.com",
  password: "123456",
  phone: "999888777",
  address: "Av. Principal 123",
  role: "user",
  createdAt: "2026-02-13T10:00:00.000Z"
}
```

### Mascotas (veterinary_pets)

```javascript
{
  id: "pet-1234567890",
  ownerId: "user-1234567890",
  name: "Max",
  species: "Perro",
  breed: "Labrador",
  age: "3",
  weight: "15",
  medicalHistory: []
}
```

### Citas (veterinary_appointments)

```javascript
{
  id: "apt-1234567890",
  userId: "user-1234567890",
  petId: "pet-1234567890",
  serviceType: "consultation",
  veterinarianId: "1",
  date: "2026-02-20",
  time: "10:00",
  reason: "Chequeo general",
  status: "pending",
  createdAt: "2026-02-13T10:00:00.000Z"
}
```

### Usuario Actual (veterinary_current_user)

```javascript
{
  id: "user-1234567890",
  name: "Juan Pérez",
  email: "juan@email.com",
  role: "user"
}
```

## 🎨 TailwindCSS - Clases Personalizadas

### Utilidades Definidas

```css
.btn-primary     /* Botón principal azul */
.btn-secondary   /* Botón secundario verde */
.btn-outline     /* Botón con borde */
.input-field     /* Campo de entrada estándar */
.card            /* Tarjeta con sombra */
```

### Paleta de Colores

```javascript
primary: {
  600: '#2f6486',  // Azul principal
  700: '#234b65',  // Azul oscuro
}
secondary: {
  500: '#00c39b',  // Verde principal
  600: '#009c7c',  // Verde oscuro
}
```

## 🔐 Sistema de Autenticación

### Flujo de Login

1. Usuario ingresa credenciales
2. `AuthContext.login()` verifica en LocalStorage
3. Si es válido, guarda usuario en estado y LocalStorage
4. Redirecciona según el rol (admin → /admin, user → /)

### Flujo de Registro

1. Usuario completa formulario en 2 pasos
2. Paso 1: Datos del dueño
3. Paso 2: Datos de la mascota
4. `AuthContext.register()` guarda en LocalStorage
5. Auto-login y redirección a home

### Protección de Rutas

```javascript
useEffect(() => {
  if (!currentUser) {
    navigate('/login');
  }
}, [currentUser]);
```

## 📋 Gestión de Estados

### Estados de Citas

- `pending` - Pendiente de confirmación
- `confirmed` - Confirmada por admin
- `completed` - Cita realizada
- `cancelled` - Cancelada

### Roles de Usuario

- `admin` - Acceso al panel administrativo
- `user` - Usuario normal con mascotas

## 🛠️ Funciones Principales

### En AuthContext.jsx

```javascript
login(email, password)      // Autenticar usuario
register(userData)          // Registrar nuevo usuario
logout()                    // Cerrar sesión
isAdmin()                   // Verificar si es administrador
```

### En AppointmentForm.jsx

```javascript
handleSubmit(e)            // Crear nueva cita
loadPets()                 // Cargar mascotas del usuario
validateDate()             // Validar fecha no sea pasada
```

### En AdminPanel.jsx

```javascript
loadData()                 // Cargar todas las citas y usuarios
updateAppointmentStatus()  // Cambiar estado de cita
calculateStats()           // Calcular estadísticas
```

## 🎯 Mejores Prácticas Aplicadas

1. **Componentes Reutilizables**: Button, Card, Section
2. **Separación de Responsabilidades**: Layout, Auth, Appointments
3. **Props Destructuring**: `const { children, variant } = props`
4. **Validación de Formularios**: Antes de enviar datos
5. **Feedback al Usuario**: Mensajes de error y éxito
6. **Responsive Design**: Mobile-first con Tailwind
7. **Código Limpio**: Nombres descriptivos y comentarios

## 🔄 Ciclo de Vida de una Cita

1. **Usuario crea cita** → Status: `pending`
2. **Admin confirma** → Status: `confirmed`
3. **Veterinario atiende** → Admin marca: `completed`
4. **O se cancela** → Status: `cancelled`

## 📱 Responsive Breakpoints

```javascript
sm: '640px'   // Móvil grande
md: '768px'   // Tablet
lg: '1024px'  // Desktop
xl: '1280px'  // Desktop grande
```

## 🧪 Testing Manual Sugerido

### Flujo de Usuario

1. ✅ Registrar cuenta nueva
2. ✅ Login con credenciales
3. ✅ Agendar cita
4. ✅ Ver mis citas
5. ✅ Cancelar cita
6. ✅ Logout

### Flujo de Admin

1. ✅ Login como admin
2. ✅ Ver dashboard con stats
3. ✅ Confirmar cita pendiente
4. ✅ Completar cita confirmada
5. ✅ Ver lista de usuarios
6. ✅ Ver lista de mascotas

## 🚀 Extensiones Futuras Sugeridas

### Fácil (Básico)

- Filtros en lista de citas
- Búsqueda de mascotas
- Ordenamiento de tablas
- Paginación

### Medio (Intermedio)

- Editar perfil de usuario
- Agregar más mascotas
- Historial médico detallado
- Exportar datos a PDF

### Avanzado

- Integración con API backend
- Sistema de notificaciones push
- Chat en tiempo real
- Pasarela de pagos

## 📖 Recursos de Aprendizaje

- [React Docs](https://react.dev)
- [React Router](https://reactrouter.com)
- [TailwindCSS](https://tailwindcss.com)
- [Vite](https://vitejs.dev)
