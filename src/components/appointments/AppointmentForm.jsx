import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { STORAGE_KEYS, VETERINARIANS, TIME_SLOTS, SERVICES } from '../../utils/constants';
import Button from '../common/Button';
import Card from '../common/Card';

const AppointmentForm = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [pets, setPets] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [formData, setFormData] = useState({
    petId: '',
    serviceType: '',
    veterinarianId: '',
    date: '',
    time: '',
    reason: '',
  });

  useEffect(() => {
    if (!currentUser) {
      navigate('/login');
      return;
    }

    // Cargar mascotas del usuario
    const allPets = JSON.parse(localStorage.getItem(STORAGE_KEYS.PETS) || '[]');
    const userPets = allPets.filter(pet => pet.ownerId === currentUser.id);
    setPets(userPets);

    // Si el usuario tiene mascotas registradas, auto-seleccionar la primera
    if (userPets.length > 0) {
      setFormData(prev => ({ ...prev, petId: userPets[0].id }));
    }
  }, [currentUser, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.petId || !formData.serviceType || !formData.veterinarianId || 
        !formData.date || !formData.time) {
      setError('Por favor completa todos los campos obligatorios');
      return;
    }

    // Verificar que la fecha no sea en el pasado
    const selectedDate = new Date(formData.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
      setError('No puedes agendar citas en fechas pasadas');
      return;
    }

    const appointments = JSON.parse(localStorage.getItem(STORAGE_KEYS.APPOINTMENTS) || '[]');
    
    const newAppointment = {
      ...formData,
      id: `apt-${Date.now()}`,
      userId: currentUser.id,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    appointments.push(newAppointment);
    localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(appointments));

    setSuccess('¡Cita agendada exitosamente!');
    
    setTimeout(() => {
      navigate('/mis-citas');
    }, 2000);
  };

  if (!currentUser) {
    return null;
  }

  if (pets.length === 0) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center py-12 px-4">
        <Card className="max-w-md w-full text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            No tienes mascotas registradas
          </h2>
          <p className="text-gray-600 mb-6">
            Para agendar una cita, primero debes registrar una mascota en tu perfil.
          </p>
          <Button onClick={() => navigate('/')} variant="primary">
            Volver al inicio
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <Card>
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800">Agendar Cita</h2>
            <p className="text-gray-600 mt-2">
              Completa los datos para agendar tu cita veterinaria
            </p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded mb-4">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-700 mb-2 font-semibold">
                Selecciona tu Mascota *
              </label>
              <select
                name="petId"
                value={formData.petId}
                onChange={handleChange}
                className="input-field"
              >
                {pets.map(pet => (
                  <option key={pet.id} value={pet.id}>
                    {pet.name} ({pet.species})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gray-700 mb-2 font-semibold">
                Tipo de Servicio *
              </label>
              <select
                name="serviceType"
                value={formData.serviceType}
                onChange={handleChange}
                className="input-field"
              >
                <option value="">Seleccionar...</option>
                <option value={SERVICES.CONSULTATION}>Consulta General</option>
                <option value={SERVICES.VACCINATION}>Vacunación</option>
                <option value={SERVICES.EMERGENCY}>Emergencia</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 mb-2 font-semibold">
                Veterinario *
              </label>
              <select
                name="veterinarianId"
                value={formData.veterinarianId}
                onChange={handleChange}
                className="input-field"
              >
                <option value="">Seleccionar...</option>
                {VETERINARIANS.map(vet => (
                  <option key={vet.id} value={vet.id}>
                    {vet.name} - {vet.specialty}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-2 font-semibold">
                  Fecha *
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="input-field"
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2 font-semibold">
                  Hora *
                </label>
                <select
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="">Seleccionar...</option>
                  {TIME_SLOTS.map(slot => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-gray-700 mb-2 font-semibold">
                Motivo de la Consulta
              </label>
              <textarea
                name="reason"
                value={formData.reason}
                onChange={handleChange}
                className="input-field"
                rows="4"
                placeholder="Describe brevemente el motivo de la consulta..."
              />
            </div>

            <div className="flex gap-4">
              <Button
                type="button"
                onClick={() => navigate('/')}
                variant="outline"
                fullWidth
              >
                Cancelar
              </Button>
              <Button type="submit" variant="primary" fullWidth>
                Agendar Cita
              </Button>
            </div>
          </form>
        </Card>

        <div className="mt-8">
          <Card className="bg-blue-50">
            <h3 className="font-semibold text-gray-800 mb-2">📋 Información Importante</h3>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Las citas deben agendarse con al menos 24 horas de anticipación</li>
              <li>• En caso de emergencia, llámanos directamente</li>
              <li>• Trae el carnet de vacunación de tu mascota si lo tienes</li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AppointmentForm;
