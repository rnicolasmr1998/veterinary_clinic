import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import veterinaria1 from "../../assets/images/veterinaria_1.jpg";
import veterinaria2 from "../../assets/images/veterinaria_2.jpg";
import veterinaria3 from "../../assets/images/veterinaria_3.jpg";
import veterinaria4 from "../../assets/images/veterinaria_4.jpg";

const HERO_IMAGES = [
  veterinaria1,
  veterinaria2,
  veterinaria3,
  veterinaria4,
];

export default function Hero() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="relative h-[calc(100vh-80px)] flex items-center justify-center bg-cover bg-center transition-all duration-700"
      style={{
        backgroundImage: `url(${HERO_IMAGES[currentImage]})`,
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-900/95 via-primary-900/85 to-primary-800/70" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight mb-6">
          Cuidamos la salud de
          <span className="block text-secondary-400 font-extrabold drop-shadow-lg">
            tus mejores amigos
          </span>
        </h1>

        <p className="text-lg md:text-xl text-primary-100 max-w-3xl mx-auto mb-10 leading-relaxed">
          Atención veterinaria integral con profesionales especializados,
          tecnología moderna y tres locales para estar siempre cerca de ti.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-5 justify-center">
          <Link to="/agendar-cita">
            <button
              className="
                px-10 py-4 rounded-full text-lg font-semibold
                bg-secondary-500 text-white
                shadow-lg shadow-secondary-500/40
                transition-all duration-300
                hover:bg-secondary-600 hover:-translate-y-1 hover:shadow-secondary-500/60
              "
            >
              Agendar cita
            </button>
          </Link>

          <Link to="/servicios">
            <button
              className="
                px-10 py-4 rounded-full text-lg font-semibold
                bg-primary-500 text-white
                shadow-lg shadow-primary-500/40
                transition-all duration-300
                hover:bg-primary-600 hover:-translate-y-1 hover:shadow-primary-500/60
              "
            >
              Ver servicios
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}

