import { useEffect, useState } from "react";
import { Users, MapPin, Stethoscope } from "lucide-react";

export default function Stats() {
    const [community, setCommunity] = useState(1000);

    useEffect(() => {
        const interval = setInterval(() => {
            setCommunity((prev) => prev + 1);
        }, 4000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="py-20 bg-radial-gradient from-primary-900 via-primary-900 to-primary-800">
            <div className="max-w-7xl mx-auto px-6">

                {/* Title */}
                <h2 className="text-center text-4xl md:text-5xl font-bold text-primary-800 mb-16 tracking-tight">
                    Nuestra comunidad en crecimiento
                </h2>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

                    {/* Comunidad */}
                    <div className="
            bg-primary-800/90 backdrop-blur
            rounded-3xl px-8 py-12 text-center
            shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08),0_25px_60px_rgba(0,0,0,0.45)]
            transition-all duration-300
            hover:-translate-y-2 hover:shadow-[0_35px_80px_rgba(0,0,0,0.55)]
          ">
                        <Users size={40} className="mx-auto mb-6 text-secondary-400" />

                        <span className="block text-5xl font-bold text-secondary-500 mb-3 tracking-tight">
                            {community.toLocaleString()}+
                        </span>

                        <span className="text-primary-200 text-lg">
                            Familias que confían en nosotros
                        </span>
                    </div>

                    {/* Locales */}
                    <div className="
            bg-primary-800/90 backdrop-blur
            rounded-3xl px-8 py-12 text-center
            shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08),0_25px_60px_rgba(0,0,0,0.45)]
            transition-all duration-300
            hover:-translate-y-2 hover:shadow-[0_35px_80px_rgba(0,0,0,0.55)]
          ">
                        <MapPin size={40} className="mx-auto mb-6 text-primary-300" />

                        <span className="block text-5xl font-bold text-white mb-3 tracking-tight">
                            3
                        </span>

                        <span className="text-primary-200 text-lg">
                            Locales veterinarios
                        </span>
                    </div>

                    {/* Veterinarios */}
                    <div className="
            bg-primary-800/90 backdrop-blur
            rounded-3xl px-8 py-12 text-center
            shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08),0_25px_60px_rgba(0,0,0,0.45)]
            transition-all duration-300
            hover:-translate-y-2 hover:shadow-[0_35px_80px_rgba(0,0,0,0.55)]
          ">
                        <Stethoscope size={40} className="mx-auto mb-6 text-secondary-500" />

                        <span className="block text-5xl font-bold text-secondary-400 mb-3 tracking-tight">
                            10+
                        </span>

                        <span className="text-primary-200 text-lg">
                            Veterinarios especialistas
                        </span>
                    </div>

                </div>
            </div>
        </section>
    );
}
