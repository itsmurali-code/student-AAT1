import React from 'react';

const Footer = (props) => {
  return (
    <footer className="footer">
      {/* This receives the "year" from App.js */}
      <p>&copy; {props.year} Student Management System. All rights reserved.</p>
    </footer>
  );
};

export default Footer;