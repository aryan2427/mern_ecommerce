import React, { useContext, useRef, useState } from 'react';
import './Navbar.css';
import logo from '../Assets/Frontend_Assets/logo.png';
import cart_icon from '../Assets/Frontend_Assets/cart_icon.png';
import { Link } from 'react-router-dom';
import { ShopContext } from '../../Context/ShopContext';
import nav_dropdown from '../Assets/Frontend_Assets/nav_dropdown.png'
const Navbar = () => {
  const [menu, setMenu] = useState("shop");
  const { cartItems } = useContext(ShopContext);
  const totalItems = Object.values(cartItems).reduce((sum, quantity) => sum + quantity, 0);
  const menuRef = useRef();

  const dropdown_toggle = (e) => {
  menuRef.current.classList.toggle('nav-menu-visible');

  // make sure the classList is accessed correctly
  if (e.target && e.target.classList) {
    e.target.classList.toggle('open');
  }
};

  return (
    <div className='navbar'>
      <div className='nav-logo'>
        <img src={logo} alt='logo' />
        <p>SHOPPER</p>
      </div>
      <img className='nav-dropdown' onClick={dropdown_toggle} src={nav_dropdown} alt="" />

      <ul ref={menuRef} className='nav-menu'>
        <li onClick={() => setMenu("shop")}>
          <Link to="/" style={{ textDecoration: 'none' }}><p>Shop</p></Link>
          {menu === "shop" && <hr />}
        </li>
        <li onClick={() => setMenu("men")}>
          <Link to="/mens" style={{ textDecoration: 'none' }}><p>Men</p></Link>
          {menu === "men" && <hr />}
        </li>
        <li onClick={() => setMenu("women")}>
          <Link to="/womens" style={{ textDecoration: 'none' }}><p>Women</p></Link>
          {menu === "women" && <hr />}
        </li>
        <li onClick={() => setMenu("kids")}>
          <Link to="/kids" style={{ textDecoration: 'none' }}><p>Kids</p></Link>
          {menu === "kids" && <hr />}
        </li>
      </ul>

      <div className='nav-login-cart'>
        {
  localStorage.getItem('auth-token') ? (
    <button onClick={() => {
      localStorage.removeItem('auth-token');
      window.location.replace('/');
    }}>
      Logout
    </button>
  ) : (
    <Link to='/login'>
      <button>Login</button>
    </Link>
  )
}

        <div className='nav-cart-icon'>
          <Link to='/cart'><img src={cart_icon} alt='cart' /></Link>
          <div className='nav-cart-count'>{totalItems}</div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
