import React from 'react';

const AboutUs = () => {
  return (
    <section className="w-full bg-white">
      <picture>
        {/* Mobile and small devices */}
        <source
          media="(max-width: 767px)"
          srcSet="/ABOUTSD.webp"
        />

        {/* Desktop and laptop devices */}
        <img
          src="/ABOUT.webp"
          alt="About The Affinity Arts"
          className="block w-full h-auto"
          loading="lazy"
  decoding="async"
        />
      </picture>
    </section>
  );
};

export default AboutUs;