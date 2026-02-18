import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { STORAGE_KEYS, VETERINARIANS } from '../../utils/constants';
import Button from '../common/Button';
import Card from '../common/Card';

const AdminPanel = () => {
  const { currentUser, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);
  const [users, setUsers] = useState([]);
  const [pets, setPets] = useState([]);
  const [stats, setStats] = useState({
    totalAppointments: 0,
    pendingAppointments: 0,
    totalUsers: 0,
    totalPets: 0,
  });

  useEffect(() => {
    if (!currentUser || !isAdmin()) {
      navigate('/');
      return;
    }

    loadData();
  }, [currentUser, navigate]);

  const loadData = () => {
    const allAppointments = JSON.parse(localStorage.getItem(STORAGE_KEYS.APPOINTMENTS) || '[]');
    const allUsers = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
    const allPets = JSON.parse(localStorage.getItem(STORAGE_KEYS.PETS) || '[]');

    setAppointments(allAppointments.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
    setUsers(allUsers.filter(u => u.role === 'user'));
    setPets(allPets);

    setStats({
      totalAppointments: allAppointments.length,
      pendingAppointments: allAppointments.filter(a => a.status === 'pending').length,
      totalUsers: allUsers.filter(u => u.role === 'user').length,
      totalPets: allPets.length,
    });
  };

  const updateAppointmentStatus = (appointmentId, newStatus) => {
    const allAppointments = JSON.parse(localStorage.getItem(STORAGE_KEYS.APPOINTMENTS) || '[]');
    const updatedAppointments = allAppointments.map(apt =>
      apt.id === appointmentId ? { ...apt, status: newStatus } : apt
    );
    
    localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(updatedAppointments));
    loadData();
  };

  const getUserName = (userId) => {
    const user = users.find(u => u.id === userId);
    return user ? user.name : 'Usuario no encontrado';
  };

  const getPetName = (petId) => {
    const pet = pets.find(p => p.id === petId);
    return pet ? pet.name : 'Mascota no encontrada';
  };

  const getVeterinarianName = (vetId) => {
    const vet = VETERINARIANS.find(v => v.id === parseInt(vetId));
    return vet ? vet.name : 'No asignado';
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

  if (!currentUser || !isAdmin()) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Panel de Administración
          </h1>
          <p className="text-gray-600">
            Bienvenido, {currentUser.name}
          </p>
        </div>

        {/* Estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <div className="text-3xl mb-2">📅</div>
            <div className="text-2xl font-bold">{stats.totalAppointments}</div>
            <div className="text-blue-100">Total Citas</div>
          </Card>

          <Card className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white">
            <div className="text-3xl mb-2">⏳</div>
            <div className="text-2xl font-bold">{stats.pendingAppointments}</div>
            <div className="text-yellow-100">Citas Pendientes</div>
          </Card>

          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
            <div className="text-3xl mb-2">👥</div>
            <div className="text-2xl font-bold">{stats.totalUsers}</div>
            <div className="text-green-100">Usuarios</div>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <div className="text-3xl mb-2">🐾</div>
            <div className="text-2xl font-bold">{stats.totalPets}</div>
            <div className="text-purple-100">Mascotas</div>
          </Card>
        </div>

        {/* Lista de Citas */}
        <Card>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Gestión de Citas
          </h2>

          {appointments.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No hay citas registradas
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-3 px-4">Fecha/Hora</th>
                    <th className="text-left py-3 px-4">Dueño</th>
                    <th className="text-left py-3 px-4">Mascota</th>
                    <th className="text-left py-3 px-4">Servicio</th>
                    <th className="text-left py-3 px-4">Veterinario</th>
                    <th className="text-left py-3 px-4">Estado</th>
                    <th className="text-left py-3 px-4">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.map((appointment) => (
                    <tr key={appointment.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div className="font-semibold">
                          {new Date(appointment.date).toLocaleDateString('es-PE')}
                        </div>
                        <div className="text-sm text-gray-600">{appointment.time}</div>
                      </td>
                      <td className="py-3 px-4">
                        {getUserName(appointment.userId)}
                      </td>
                      <td className="py-3 px-4">
                        {getPetName(appointment.petId)}
                      </td>
                      <td className="py-3 px-4 capitalize">
                        {appointment.serviceType}
                      </td>
                      <td className="py-3 px-4">
                        {getVeterinarianName(appointment.veterinarianId)}
                      </td>
                      <td className="py-3 px-4">
                        {getStatusBadge(appointment.status)}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex gap-2">
                          {appointment.status === 'pending' && (
                            <>
                              <button
                                onClick={() => updateAppointmentStatus(appointment.id, 'confirmed')}
                                className="text-blue-600 hover:text-blue-800 text-sm font-semibold"
                              >
                                Confirmar
                              </button>
                              <button
                                onClick={() => updateAppointmentStatus(appointment.id, 'cancelled')}
                                className="text-red-600 hover:text-red-800 text-sm font-semibold"
                              >
                                Cancelar
                              </button>
                            </>
                          )}
                          {appointment.status === 'confirmed' && (
                            <button
                              onClick={() => updateAppointmentStatus(appointment.id, 'completed')}
                              className="text-green-600 hover:text-green-800 text-sm font-semibold"
                            >
                              Completar
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        {/* Lista de Usuarios */}
        <Card className="mt-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Usuarios Registrados
          </h2>

          {users.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No hay usuarios registrados
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-3 px-4">Nombre</th>
                    <th className="text-left py-3 px-4">Email</th>
                    <th className="text-left py-3 px-4">Teléfono</th>
                    <th className="text-left py-3 px-4">Mascotas</th>
                    <th className="text-left py-3 px-4">Fecha Registro</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => {
                    const userPets = pets.filter(p => p.ownerId === user.id);
                    return (
                      <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4 font-semibold">{user.name}</td>
                        <td className="py-3 px-4">{user.email}</td>
                        <td className="py-3 px-4">{user.phone}</td>
                        <td className="py-3 px-4">
                          {userPets.length > 0 ? (
                            <div className="text-sm">
                              {userPets.map(pet => (
                                <div key={pet.id}>{pet.name} ({pet.species})</div>
                              ))}
                            </div>
                          ) : (
                            <span className="text-gray-400">Sin mascotas</span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-600">
                          {new Date(user.createdAt).toLocaleDateString('es-PE')}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default AdminPanel;
