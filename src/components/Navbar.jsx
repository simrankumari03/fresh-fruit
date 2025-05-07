import React, { useState } from 'react'; // Import useState
import { FaLeaf } from "react-icons/fa";
import { MdMenu } from "react-icons/md"; // Import MdMenu for the hamburger menu

const NavbarMenu = [
    { id: 1, title: "Home", link: "/" },
    { id: 2, title: "Products", link: "#" },
    { id: 3, title: "About", link: "#" },
    { id: 4, title: "Contact", link: "#" },
];

const Navbar = () => {
  const [menuVisible, setMenuVisible] = useState(false); 

  const toggleMenu = () => {
    setMenuVisible(!menuVisible); 
  };

  return (
    <nav>
      <div className=' container flex justify-between items-center py-4 md:pt-4'>
        <div className='text-2xl flex items-center gap-2 font-bold uppercase'>
          <p className='ml-10 text-red-500'>Fruit</p>
          <p className='text-orange-500'>Store</p>
          <FaLeaf className='text-green-500' />
        </div>
        <div className={`${menuVisible ? 'block' : 'hidden'} md:block`}> 
          <ul className='flex flex-row items-center gap-6 text-gray-600'> 
            {NavbarMenu.map((menu) => (
              <li key={menu.id} className='text-xl'>
                <a
                  href={menu.link}
                  className='inline-block py-1 px-3 hover:text-red-500 hover:shadow[0_3px_0_-1px_rgba(0,0,0,0.2)] font-semibold'
                >
                  {menu.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className='md:hidden'> 
          <button
            onClick={toggleMenu} 
            className='text-4xl hover:text-red-500'
          >
            <MdMenu />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;