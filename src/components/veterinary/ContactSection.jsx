import Container from '../layout/Container';
import { veterinaryData } from '../../data/veterinaryData';

const ContactSection = () => {
  return (
    <section className="py-16 bg-white">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Contacto</h2>
            <p className="text-gray-600 mb-6">
              {veterinaryData.contact.description}
            </p>
            <div className="space-y-3">
              <p className="text-gray-700">
                <span className="font-semibold">📞 Teléfono:</span> {veterinaryData.contact.phone}
              </p>
              <p className="text-gray-700">
                <span className="font-semibold">✉️ Email:</span> {veterinaryData.contact.email}
              </p>
            </div>
          </div>
          
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Dirección</h2>
            <p className="text-gray-700 mb-2">
              📍 {veterinaryData.location.address}
            </p>
            <a href="#" className="text-primary-600 hover:underline">
              {veterinaryData.location.mapLink}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ContactSection;
