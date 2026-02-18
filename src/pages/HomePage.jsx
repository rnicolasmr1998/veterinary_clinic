import HeroSection from '../components/veterinary/Hero';
import Newsletter from '../components/veterinary/Newsletter';
import Testimonials from '../components/veterinary/Testimonials';
import Faq from '../components/veterinary/Faq';
import Stats from '../components/veterinary/Stats';

const HomePage = () => {
  return (
    <div>
      <HeroSection />
      <Stats />
      <Faq />
      <Testimonials />
      <Newsletter />
    </div>
  );
};

export default HomePage;
