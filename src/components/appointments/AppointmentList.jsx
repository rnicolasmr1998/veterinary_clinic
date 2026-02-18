import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { STORAGE_KEYS, VETERINARIANS } from '../../utils/constants';
import Button from '../common/Button';
import Card from '../common/Card';

const AppointmentList = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);
  const [pets, setPets] = useState([]);

  useEffect(() => {
    if (!currentUser) {
      navigate('/login');
      return;
    }

    loadAppointments();
  }, [currentUser, navigate]);

  const loadAppointments = () => {
    const allAppointments = JSON.parse(localStorage.getItem(STORAGE_KEYS.APPOINTMENTS) || '[]');
    const userAppointments = allAppointments
      .filter(apt => apt.userId === currentUser.id)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    setAppointments(userAppointments);

    const allPets = JSON.parse(localStorage.getItem(STORAGE_KEYS.PETS) || '[]');
    setPets(allPets);
  };

  const cancelAppointment = (appointmentId) => {
    if (!window.confirm('¿Estás seguro de que quieres cancelar esta cita?')) {
      return;
    }

    const allAppointments = JSON.parse(localStorage.getItem(STORAGE_KEYS.APPOINTMENTS) || '[]');
    const updatedAppointments = allAppointments.map(apt =>
      apt.id === appointmentId ? { ...apt, status: 'cancelled' } : apt
    );
    
    localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(updatedAppointments));
    loadAppointments();
  };

  const getPetName = (petId) => {
    const pet = pets.find(p => p.id === petId);
    return pet ? pet.name : 'Mascota no encontrada';
  };

  const getVeterinarianName = (vetId) => {
    const vet = VETERINARIANS.find(v => v.id === parseInt(vetId));
    return vet ? vet.name : 'Veterinario no asignado';
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: 'bg-yellow-100 text-yellow-800',
      confirmed: 'bg-blue-100 text-blue-800',
      completed: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
    };

    const labels = {
      pending: 'Pendiente',
      confirmed: 'Confirmada',
      completed: 'Completada',
      cancelled: 'Cancelada',
    };

    return (
      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${badges[status]}`}>
        {labels[status]}
      </span>
    );
  };

  const getServiceLabel = (service) => {
    const labels = {
      consultation: 'Consulta General',
      vaccination: 'Vacunación',
      emergency: 'Emergencia',
    };
    return labels[service] || service;
  };

  if (!currentUser) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Mis Citas</h1>
          <Button onClick={() => navigate('/agendar-cita')} variant="primary">
            + Nueva Cita
          </Button>
        </div>

        {appointments.length === 0 ? (
          <Card className="text-center py-12">
            <div className="text-6xl mb-4">📅</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              No tienes citas agendadas
            </h2>
            <p className="text-gray-600 mb-6">
              Agenda tu primera cita para el cuidado de tu mascota
            </p>
            <Button onClick={() => navigate('/agendar-cita')} variant="primary">
              Agendar Cita
            </Button>
          </Card>
        ) : (
          <div className="grid gap-6">
            {appointments.map(appointment => (
              <Card key={appointment.id}>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-xl font-bold text-gray-800">
                        {getPetName(appointment.petId)}
                      </h3>
                      {getStatusBadge(appointment.status)}
                    </div>

                    <div className="grid md:grid-cols-2 gap-2 text-gray-700">
                      <div>
                        <span className="font-semibold">📋 Servicio:</span>{' '}
                        {getServiceLabel(appointment.serviceType)}
                      </div>
                      <div>
                        <span className="font-semibold">👨‍⚕️ Veterinario:</span>{' '}
                        {getVeterinarianName(appointment.veterinarianId)}
                      </div>
                      <div>
                        <span className="font-semibold">📅 Fecha:</span>{' '}
                        {new Date(appointment.date).toLocaleDateString('es-PE')}
                      </div>
                      <div>
                        <span className="font-semibold">🕐 Hora:</span>{' '}
                        {appointment.time}
                      </div>
                    </div>

                    {appointment.reason && (
                      <div className="mt-3 text-gray-600">
                        <span className="font-semibold">Motivo:</span> {appointment.reason}
                      </div>
                    )}
                  </div>

                  {appointment.status === 'pending' && (
                    <div className="mt-4 md:mt-0 md:ml-4">
                      <Button
                        onClick={() => cancelAppointment(appointment.id)}
                        variant="danger"
                      >
                        Cancelar Cita
                      </Button>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AppointmentList;
