import React, { useContext } from 'react';
import './ProductDisplay.css';
import { ShopContext } from '../../Context/ShopContext';

const ProductDisplay = ({ product }) => {
  const { addToCart } = useContext(ShopContext);

  return (
    <div className="productdisplay">
      <div className="productdisplay-left">
        <div className="productdisplay-img-list">
          <img src={product.image} alt="thumb1" />
          <img src={product.image} alt="thumb2" />
          <img src={product.image} alt="thumb3" />
          <img src={product.image} alt="thumb4" />
        </div>
        <div className="productdisplay-main-img">
          <img src={product.image} alt="main" />
        </div>
      </div>

      <div className="productdisplay-right">
        <h1>{product.name}</h1>
        <div className="productdisplay-right-stars">
          ★★★★☆ <span>({product.ratingCount || 122})</span>
        </div>
        <div className="productdisplay-right-prices">
          <div className="old-price">₹{product.old_price || (product.new_price + 20)}</div>
          <div className="new-price">₹{product.new_price}</div>
        </div>
        <div className="productdisplay-right-description">
          A lightweight, pullover shirt, close-fitting and with a round neckline and short sleeves.
        </div>
        <div className="productdisplay-right-size">
          <h3>Select Size</h3>
          <div className="sizes">
            <span>S</span><span>M</span><span>L</span><span>XL</span><span>XXL</span>
          </div>
        </div>
        <button onClick={() => addToCart(product.id)}>ADD TO CART</button>
        <p><strong>Category:</strong> {product.category}, T-Shirt, Crop Top</p>
        <p><strong>Tags:</strong> Modern, Latest</p>
      </div>
    </div>
  );
};

export default ProductDisplay;
