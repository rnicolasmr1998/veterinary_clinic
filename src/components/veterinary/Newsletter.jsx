import { useState } from "react";
import { Mail } from "lucide-react";

const Newsletter = () => {
    const [email, setEmail] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!email) {
            setMessage("Por favor ingresa tu correo electrónico");
            return;
        }

        setIsSubmitting(true);

        setTimeout(() => {
            setMessage("¡Gracias por suscribirte! Recibirás nuestras novedades.");
            setEmail("");
            setIsSubmitting(false);

            setTimeout(() => setMessage(""), 3000);
        }, 1000);
    };

    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 md:px-10">
                <div className="max-w-3xl mx-auto text-center">

                    {/* Icono */}
                    <div className="w-24 h-24 mx-auto mb-8 rounded-3xl 
                          bg-primary-100 text-primary-600 
                          flex items-center justify-center
                          shadow-lg shadow-primary-200/50">
                        <Mail size={42} />
                    </div>

                    {/* Título */}
                    <h2 className="text-3xl md:text-4xl font-bold text-primary-800 mb-4">
                        Mantente informado
                    </h2>

                    {/* Descripción */}
                    <p className="text-primary-600 text-lg mb-10 leading-relaxed">
                        Suscríbete a nuestro newsletter y recibe consejos, promociones y
                        novedades sobre el cuidado de tu mascota.
                    </p>

                    {/* Formulario */}
                    <form
                        onSubmit={handleSubmit}
                        className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto"
                    >
                        <input
                            type="email"
                            placeholder="Tu correo electrónico"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            disabled={isSubmitting}
                            className="flex-1 px-6 py-4 rounded-full
                         bg-white text-primary-800
                         border-2 border-primary-200
                         focus:outline-none focus:ring-4 focus:ring-primary-200/60
                         focus:border-primary-400
                         disabled:opacity-70"
                        />

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="px-10 py-4 rounded-full font-semibold text-white
                         bg-primary-500 hover:bg-primary-600
                         transition
                         disabled:opacity-70 disabled:cursor-not-allowed
                         shadow-lg shadow-primary-300/40"
                        >
                            {isSubmitting ? "Enviando..." : "Suscribirse"}
                        </button>
                    </form>

                    {/* Mensaje */}
                    {message && (
                        <p
                            className={`mt-6 px-6 py-3 rounded-lg text-sm font-medium inline-block
                ${message.includes("Gracias")
                                    ? "bg-secondary-100 text-secondary-700"
                                    : "bg-red-100 text-red-700"
                                }`}
                        >
                            {message}
                        </p>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Newsletter;

