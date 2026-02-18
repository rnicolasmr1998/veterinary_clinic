import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import ServiceCard from "../components/veterinary/ServiceCard";
import Button from "../components/common/Button";
import { veterinaryData } from "../data/veterinaryData";

const ServicesPage = () => {
  return (
    <section className="min-h-screen bg-primary-50 py-16">
      <Container>
        {/* Header */}
        <div className="text-center mb-14">
          <h1 className="text-4xl md:text-5xl font-extrabold text-primary-800 mb-4">
            Nuestros Servicios
          </h1>
          <p className="text-lg text-primary-600 max-w-2xl mx-auto">
            Brindamos atención veterinaria integral, preventiva y especializada
            para garantizar el bienestar de tu mascota.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {veterinaryData.services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        {/* CTA */}
        <div className="bg-white rounded-2xl shadow-xl border border-primary-100 p-10 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-primary-800 mb-4">
            ¿Listo para agendar una cita?
          </h2>
          <p className="text-primary-600 mb-8 max-w-xl mx-auto">
            Nuestro equipo médico está disponible para atender a tu mascota con
            el cuidado y profesionalismo que merece.
          </p>

          <Link to="/agendar-cita">
            <Button
              variant="secondary"
              className="text-lg px-10 py-4 rounded-full shadow-lg shadow-secondary-500/30 hover:shadow-secondary-500/50 transition"
            >
              Agendar cita ahora
            </Button>
          </Link>
        </div>
      </Container>
    </section>
  );
};

export default ServicesPage;

