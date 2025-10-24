import React from 'react'
import './DescriptionBox.css'
const DescriptionBox = () => {
  return (
    <div className='descriptionbox'>
        <div className="descriptionbox-navigator">
            <div className="descriptionbox-nav-box">Description</div>
            <div className="descriptionbox-nav-box fade">Reviews(122)</div>
        </div>
        <div className="descriptionbox-description">
            <p>The e-commerce website is a modern, responsive web application designed for online shopping. It allows users to browse a wide range of products across various categories such as men's, women's, and kids' fashion. The platform offers an intuitive and visually appealing user interface, enabling users to explore products, view detailed descriptions, select sizes, add items to a cart, and proceed to checkout.</p>
            <p>
                This e-commerce platform serves as an ideal solution for small to medium businesses looking to establish an online presence. It can be customized further for various industries, including apparel, electronics, or home goods.
            </p>
        </div>
    </div>
  )
}

export default DescriptionBox