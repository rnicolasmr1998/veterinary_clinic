import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { STORAGE_KEYS } from '../../utils/constants';
import Button from '../common/Button';
import Card from '../common/Card';

const RegisterForm = () => {
  const [step, setStep] = useState(1);
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  // Datos del dueño
  const [ownerData, setOwnerData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    address: '',
  });

  // Datos de la mascota
  const [petData, setPetData] = useState({
    name: '',
    species: '',
    breed: '',
    age: '',
    weight: '',
  });

  const handleOwnerChange = (e) => {
    setOwnerData({ ...ownerData, [e.target.name]: e.target.value });
  };

  const handlePetChange = (e) => {
    setPetData({ ...petData, [e.target.name]: e.target.value });
  };

  const validateStep1 = () => {
    if (!ownerData.name || !ownerData.email || !ownerData.password || !ownerData.phone) {
      setError('Por favor completa todos los campos obligatorios');
      return false;
    }

    if (ownerData.password !== ownerData.confirmPassword) {
      setError('Las contraseñas no coinciden');
      return false;
    }

    if (ownerData.password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres');
      return false;
    }

    return true;
  };

  const validateStep2 = () => {
    if (!petData.name || !petData.species) {
      setError('Por favor completa el nombre y la especie de tu mascota');
      return false;
    }
    return true;
  };

  const handleNextStep = () => {
    setError('');
    if (step === 1 && validateStep1()) {
      setStep(2);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!validateStep2()) return;

    const userData = {
      ...ownerData,
      pets: [{ ...petData, id: `pet-${Date.now()}` }],
    };

    delete userData.confirmPassword;

    const result = register(userData);

    if (result.success) {
      // Guardar la mascota
      const pets = JSON.parse(localStorage.getItem(STORAGE_KEYS.PETS) || '[]');
      pets.push({
        ...petData,
        id: `pet-${Date.now()}`,
        ownerId: result.user.id,
        medicalHistory: [],
      });
      localStorage.setItem(STORAGE_KEYS.PETS, JSON.stringify(pets));

      navigate('/');
    } else {
      setError(result.error);
      setStep(1);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center py-12 px-4">
      <Card className="max-w-2xl w-full">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">Crear Cuenta</h2>
          <p className="text-gray-600 mt-2">
            Paso {step} de 2: {step === 1 ? 'Datos del Dueño' : 'Datos de la Mascota'}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className={`text-sm ${step >= 1 ? 'text-primary-600 font-semibold' : 'text-gray-400'}`}>
              Dueño
            </span>
            <span className={`text-sm ${step >= 2 ? 'text-primary-600 font-semibold' : 'text-gray-400'}`}>
              Mascota
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(step / 2) * 100}%` }}
            />
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {step === 1 ? (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-2">
                  Nombre Completo *
                </label>
                <input
                  type="text"
                  name="name"
                  value={ownerData.name}
                  onChange={handleOwnerChange}
                  className="input-field"
                  placeholder="Juan Pérez"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  Teléfono *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={ownerData.phone}
                  onChange={handleOwnerChange}
                  className="input-field"
                  placeholder="999 888 777"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">
                Email *
              </label>
              <input
                type="email"
                name="email"
                value={ownerData.email}
                onChange={handleOwnerChange}
                className="input-field"
                placeholder="correo@ejemplo.com"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">
                Dirección
              </label>
              <input
                type="text"
                name="address"
                value={ownerData.address}
                onChange={handleOwnerChange}
                className="input-field"
                placeholder="Av. Principal 123"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-2">
                  Contraseña *
                </label>
                <input
                  type="password"
                  name="password"
                  value={ownerData.password}
                  onChange={handleOwnerChange}
                  className="input-field"
                  placeholder="••••••••"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  Confirmar Contraseña *
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={ownerData.confirmPassword}
                  onChange={handleOwnerChange}
                  className="input-field"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <Button onClick={handleNextStep} variant="primary" fullWidth>
              Siguiente
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-2">
                  Nombre de la Mascota *
                </label>
                <input
                  type="text"
                  name="name"
                  value={petData.name}
                  onChange={handlePetChange}
                  className="input-field"
                  placeholder="Max"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  Especie *
                </label>
                <select
                  name="species"
                  value={petData.species}
                  onChange={handlePetChange}
                  className="input-field"
                >
                  <option value="">Seleccionar...</option>
                  <option value="Perro">Perro</option>
                  <option value="Gato">Gato</option>
                  <option value="Ave">Ave</option>
                  <option value="Otro">Otro</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-2">
                  Raza
                </label>
                <input
                  type="text"
                  name="breed"
                  value={petData.breed}
                  onChange={handlePetChange}
                  className="input-field"
                  placeholder="Labrador"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  Edad (años)
                </label>
                <input
                  type="number"
                  name="age"
                  value={petData.age}
                  onChange={handlePetChange}
                  className="input-field"
                  placeholder="3"
                  min="0"
                  step="0.1"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">
                Peso (kg)
              </label>
              <input
                type="number"
                name="weight"
                value={petData.weight}
                onChange={handlePetChange}
                className="input-field"
                placeholder="15"
                min="0"
                step="0.1"
              />
            </div>

            <p className="text-sm text-gray-500">
              * El resto de información médica se completará después de la primera cita con el veterinario
            </p>

            <div className="flex gap-4">
              <Button
                type="button"
                onClick={() => setStep(1)}
                variant="outline"
                fullWidth
              >
                Atrás
              </Button>
              <Button type="submit" variant="primary" fullWidth>
                Crear Cuenta
              </Button>
            </div>
          </form>
        )}

        <div className="mt-6 text-center">
          <p className="text-gray-600">
            ¿Ya tienes una cuenta?{' '}
            <Link to="/login" className="text-primary-600 hover:underline">
              Inicia sesión
            </Link>
          </p>
        </div>
      </Card>
    </div>
  );
};

export default RegisterForm;
