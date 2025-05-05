import React, { useState } from 'react';
import ResponsiveMenu from './ResponsiveMenu';
import { MdMenu } from "react-icons/md";

const App = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <div>
      <button
        onClick={toggleMenu}
        className='text-4xl fixed top-4 left-4 z-30'
      >
        <MdMenu />
      </button>
      <ResponsiveMenu open={menuOpen} />
    </div>
  );
};

export default App;