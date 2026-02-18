import ServiceCard from './ServiceCard';
import Container from '../layout/Container';
import { veterinaryData } from '../../data/veterinaryData';

const ServicesGrid = () => {
  return (
    <section className="py-16 bg-gray-50">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {veterinaryData.services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default ServicesGrid;
