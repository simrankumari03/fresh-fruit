import React from 'react';

const About = () => {
  return (
    <section
      id="about" // Add this id
      className="relative bg-gradient-to-r from-gray-500 to-orange-300 text-white py-20"
    >
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        <h2 className="text-5xl font-bold text-center mb-8">About Us</h2>
        <div className="bg- text-gray-800 p-8 rounded-lg shadow-lg">
          <p className="text-lg leading-relaxed">
            At our fruits store, we believe that good health begins with fresh, natural food. That’s why we are dedicated to providing the freshest, highest-quality fruits directly to your doorstep. Whether you're looking for seasonal favorites, exotic varieties, or everyday essentials, we offer a wide selection sourced from trusted farms and growers.
          </p>
          <p className="text-lg leading-relaxed mt-6">
            Our mission is to make healthy eating easy and enjoyable by combining convenience, quality, and affordability. With a focus on freshness, sustainability, and customer satisfaction, we strive to deliver not just fruits, but a better lifestyle.
          </p>
          <p className="text-lg leading-relaxed mt-6">
            Join us on our journey to promote healthy living—one fruit at a time.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;