import React from 'react';
import Logo from '../Logo/index.jsx'
import Menu from '../Menu/index.jsx';

const Header = () => {
  return (
    <div className="header">
      <div className=" container header_container">
        <Logo/>
        <Menu />
      </div>
    </div>
  );
};

export default Header;
