import React from 'react';

const Header = (props) => {
  return (
    <header className="header">
      {/* This receives the "title" from App.js */}
      <h1>{props.title}</h1>
    </header>
  );
};

export default Header;