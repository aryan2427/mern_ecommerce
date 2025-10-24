import React, { createContext, useState, useEffect } from "react";


export const ShopContext = createContext(null);

// Create default cart with all items initialized to 0 quantity
const getDefaultCart = () => {
  let cart = {};
  for (let index = 0; index < 300+1; index++) {
    cart[index] = 0;
  }
  return cart;
};

const ShopContextProvider = (props) => {
  const [all_product,setAll_Product] = useState([]);
  const [cartItems, setCartItems] = useState(getDefaultCart());

  useEffect(() => {
  fetch('http://localhost:4000/allproducts')
    .then((response) => response.json())
    .then((data) => setAll_Product(data));

  if (localStorage.getItem('auth-token')) {
    fetch('http://localhost:4000/getcart', {
      method: 'POST',
      headers: {
        Accept: 'application/json', // ✅ Correct
        'auth-token': `${localStorage.getItem('auth-token')}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({}) // ✅ Send valid empty JSON object
    })
      .then((response) => response.json())
      .then((data) => setCartItems(data))
      .catch((err) => console.error("Get cart error:", err));
  }
}, []);

  const addToCart = (itemID) => {
    setCartItems((prev) => ({ ...prev, [itemID]: prev[itemID] + 1 }));
    if(localStorage.getItem('auth-token')){
      fetch('http://localhost:4000/addtocart',{
        method:'POST',
        headers:{
          Accept:'application/json',
          'auth-token':`${localStorage.getItem('auth-token')}`,
          'Content-Type': 'application/json',
        },
        body:JSON.stringify({"itemId":itemID}),
      })
      .then((response)=>response.json())
      .then((data)=>console.log(data));
    }
  };

  const removeFromCart = (itemID) => {
    setCartItems((prev) => ({ ...prev, [itemID]: prev[itemID] - 1 }));
    if(localStorage.getItem('auth-token')){
       fetch('http://localhost:4000/removefromcart',{
        method:'POST',
        headers:{
          Accept:'application/json',
          'auth-token':`${localStorage.getItem('auth-token')}`,
          'Content-Type': 'application/json',
        },
        body:JSON.stringify({"itemId":itemID}),
      })
      .then((response)=>response.json())
      .then((data)=>console.log(data));
    }
  };

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        const itemInfo = all_product.find(
          (product) => product.id === Number(item)
        );
        if (itemInfo) {
          totalAmount += itemInfo.new_price * cartItems[item];
        }
      }
    }
    return totalAmount;
  };

  useEffect(() => {
    console.log("Updated Cart:", cartItems);
  }, [cartItems]);

  const contextValue = {
    all_products: all_product,
    cartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
  };

  return (
    <ShopContext.Provider value={contextValue}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
