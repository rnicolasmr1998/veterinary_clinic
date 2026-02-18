const Section = ({ children, className = '', bg = 'white' }) => {
  const bgColors = {
    white: 'bg-white',
    gray: 'bg-gray-50',
    blue: 'bg-blue-50',
  };

  return (
    <section className={`py-12 ${bgColors[bg]} ${className}`}>
      {children}
    </section>
  );
};

export default Section;
