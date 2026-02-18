import { useState } from "react";
import { Facebook, Instagram, Twitter, Linkedin, MapPin } from "lucide-react";

const Footer = () => {
  const [email, setEmail] = useState("");
  const currentYear = new Date().getFullYear();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    console.log("Correo suscrito:", email);
    setEmail("");
  };

  return (
    <footer className="bg-gradient-to-b from-primary-800 to-primary-900 text-white">
      <div className="max-w-8xl mx-auto px-8 lg:px-12 py-16">
        {/* Sección superior */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Columna 1: Marca - 4 columnas */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/logo-veterinaria.png"
                alt="Clínica Veterinaria"
                className="w-12 h-12 rounded-xl object-cover"
              />
              <h3 className="text-xl font-bold">Clínica Veterinaria</h3>
            </div>

            <p className="text-primary-200 text-sm leading-relaxed mb-6">
              Cuidamos la salud y bienestar de tus mascotas con amor,
              experiencia y tecnología moderna.
            </p>

            {/* Newsletter */}
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                type="email"
                placeholder="Tu correo"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-4 py-2 rounded-lg text-gray-800 outline-none focus:ring-2 focus:ring-primary-400"
              />
              <button
                type="submit"
                className="bg-primary-500 hover:bg-primary-600 px-4 py-2 rounded-lg font-semibold transition whitespace-nowrap"
              >
                Suscribir
              </button>
            </form>

            <p className="text-xs text-primary-300 mt-3">
              Al suscribirte aceptas nuestra{" "}
              <a href="#" className="underline hover:text-white">
                política de privacidad
              </a>.
            </p>
          </div>

          {/* Columna 2: Servicios - 2 columnas */}
          <div className="md:col-span-2">
            <h4 className="text-lg font-bold mb-4">Servicios</h4>
            <ul className="space-y-3 text-primary-200 text-sm">
              <li className="hover:text-white transition cursor-pointer">Consulta veterinaria</li>
              <li className="hover:text-white transition cursor-pointer">Vacunación</li>
              <li className="hover:text-white transition cursor-pointer">Cirugías</li>
              <li className="hover:text-white transition cursor-pointer">Emergencias 24/7</li>
              <li className="hover:text-white transition cursor-pointer">Baño y estética</li>
            </ul>
          </div>

          {/* Columna 3: Contacto - 3 columnas */}
          <div className="md:col-span-3">
            <h4 className="text-lg font-bold mb-4">Contacto</h4>
            <ul className="space-y-3 text-primary-200 text-sm">
              <li className="flex items-center gap-2">
                <span>📞</span> +51 999 888 777
              </li>
              <li className="flex items-center gap-2">
                <span>✉️</span> contacto@veterinaria.com
              </li>
              <li className="flex items-start gap-2">
                <span>📍</span>
                <div>
                  <p className="font-medium text-white mb-1">Tres locales:</p>
                  <ul className="space-y-1 text-primary-200">
                    <li>• Santiago de Surco</li>
                    <li>• Chorrillos</li>
                    <li>• San Juan de Miraflores</li>
                  </ul>
                </div>
              </li>
              <li className="flex items-center gap-2">
                <span>🕒</span> Lun - Dom: 8:00 a.m. - 9:00 p.m.
              </li>
            </ul>
          </div>

          {/* Columna 4: Redes - 3 columnas */}
          <div className="md:col-span-3">
            <h4 className="text-lg font-bold mb-4">Síguenos</h4>
            <p className="text-primary-200 text-sm mb-4">
              Mantente al día con nuestras novedades y promociones especiales.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-11 h-11 flex items-center justify-center bg-white/10 backdrop-blur-sm text-white rounded-xl hover:bg-primary-500 hover:scale-110 transition-all duration-300"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="w-11 h-11 flex items-center justify-center bg-white/10 backdrop-blur-sm text-white rounded-xl hover:bg-primary-500 hover:scale-110 transition-all duration-300"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="w-11 h-11 flex items-center justify-center bg-white/10 backdrop-blur-sm text-white rounded-xl hover:bg-primary-500 hover:scale-110 transition-all duration-300"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="w-11 h-11 flex items-center justify-center bg-white/10 backdrop-blur-sm text-white rounded-xl hover:bg-primary-500 hover:scale-110 transition-all duration-300"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-600/30 my-5"></div>

        {/* Footer inferior */}
        <div className="text-center text-sm text-primary-300">
          <p>© {currentYear} Clínica Veterinaria. Todos los derechos reservados.</p>
          <p className="text-xs mt-2 text-primary-400">
            Santiago de Surco • Chorrillos • San Juan de Miraflores
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;