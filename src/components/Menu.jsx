import React from 'react';

const MenuData = [
  {
    id: 1,
    name: "Apple",
    price: 250,
    link: "#",
    image: "/assets/apple-fruit.jpg", 
  },
  {
    id: 2,
    name: "Banana",
    price: 60,
    link: "#",
    image: "/assets/Banana3.jpg", 
  },
  {
    id: 3,
    name: "Orange",
    price: 150,
    link: "#",
    image: "/assets/orange.jpg",
  },
];

const Menu = () => {
  return (
    <section className='bg-gray-400 py-20'>
      <div className='container mx-auto'>
        <h2 className='text-5xl font-bold text-center text-gray-800 mb-12'>Our Menu</h2>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-10'>
          {MenuData.map((item) => (
            <div
              key={item.id}
              className='bg-yellow-100 p-5 rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300'
            >
              <img
                src={item.image}
                alt={item.name}
                className='w-full h-48 object-cover rounded-t-lg mb-5'
              />
              <h3 className='text-2xl font-semibold text-gray-800 mb-2'>{item.name}</h3>
              <p className='text-xl text-gray-600 mb-4'>Price: {item.price}</p>
              <a
                href={item.link}
                className='inline-block bg-orange-500 text-white px-6 py-2 rounded-md hover:bg-orange-600 transition duration-300'
              >
                Order Now
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;