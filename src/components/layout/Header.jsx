import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-primary-700 to-primary-600 shadow-lg backdrop-blur">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow">
              <img
                src="/logo-veterinaria.png"
                alt="Clínica Veterinaria"
                className="w-8 h-8 object-contain"
              />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">
              Clínica Veterinaria
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 text-white">
            <NavLink to="/">Inicio</NavLink>
            <NavLink to="/servicios">Servicios</NavLink>

            {currentUser ? (
              <>
                {currentUser.role === "admin" ? (
                  <NavLink to="/admin">Panel Admin</NavLink>
                ) : (
                  <NavLink to="/mis-citas">Mis Citas</NavLink>
                )}

                <button
                  onClick={handleLogout}
                  className="ml-4 px-4 py-2 rounded-full bg-white text-primary-700 font-semibold hover:bg-primary-50 transition"
                >
                  Cerrar sesión
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login">Login</NavLink>
                <Link
                  to="/registro"
                  className="ml-2 px-4 py-2 rounded-full bg-secondary-500 text-white font-semibold hover:bg-secondary-600 transition"
                >
                  Registrarse
                </Link>
              </>
            )}
          </nav>

          {/* Mobile Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white"
            aria-label="Abrir menú"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-primary-700 rounded-xl mb-4 p-4 space-y-3 text-white animate-fade-in">
            <MobileLink to="/" onClick={setIsMenuOpen}>
              Inicio
            </MobileLink>
            <MobileLink to="/servicios" onClick={setIsMenuOpen}>
              Servicios
            </MobileLink>

            {currentUser ? (
              <>
                {currentUser.role === "admin" ? (
                  <MobileLink to="/admin" onClick={setIsMenuOpen}>
                    Panel Admin
                  </MobileLink>
                ) : (
                  <MobileLink to="/mis-citas" onClick={setIsMenuOpen}>
                    Mis Citas
                  </MobileLink>
                )}

                <button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-lg hover:bg-primary-600 transition"
                >
                  Cerrar sesión
                </button>
              </>
            ) : (
              <>
                <MobileLink to="/login" onClick={setIsMenuOpen}>
                  Login
                </MobileLink>
                <MobileLink to="/registro" onClick={setIsMenuOpen}>
                  Registrarse
                </MobileLink>
              </>
            )}
          </div>
        )}
      </div>
    </header>
  );
};

/* ===== Helpers ===== */

const NavLink = ({ to, children }) => (
  <Link
    to={to}
    className="font-medium hover:text-primary-200 transition-colors"
  >
    {children}
  </Link>
);

const MobileLink = ({ to, onClick, children }) => (
  <Link
    to={to}
    onClick={() => onClick(false)}
    className="block px-3 py-2 rounded-lg hover:bg-primary-600 transition"
  >
    {children}
  </Link>
);

export default Header;

