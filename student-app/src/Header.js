import React from 'react';

function Header(props) {
  return <h2 style={{ textAlign: 'center', color: '#333' }}>{props.title}</h2>;
}

export default Header;