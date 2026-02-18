export const ROLES = {
  ADMIN: 'admin',
  USER: 'user',
};

export const APPOINTMENT_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
};

export const SERVICES = {
  CONSULTATION: 'consultation',
  VACCINATION: 'vaccination',
  EMERGENCY: 'emergency',
};

export const STORAGE_KEYS = {
  USERS: 'veterinary_users',
  APPOINTMENTS: 'veterinary_appointments',
  PETS: 'veterinary_pets',
  CURRENT_USER: 'veterinary_current_user',
};

export const VETERINARIANS = [
  { id: 1, name: 'Dr. Carlos Mendoza', specialty: 'Medicina General' },
  { id: 2, name: 'Dra. Ana García', specialty: 'Cirugía' },
  { id: 3, name: 'Dr. Luis Torres', specialty: 'Dermatología' },
  { id: 4, name: 'Dra. María Rodríguez', specialty: 'Medicina Interna' },
];

export const TIME_SLOTS = [
  '08:00', '09:00', '10:00', '11:00', '12:00',
  '14:00', '15:00', '16:00', '17:00', '18:00'
];
