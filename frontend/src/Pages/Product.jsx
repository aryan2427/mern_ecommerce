import React, { useContext } from 'react';
import { ShopContext } from '../Context/ShopContext';
import { useParams } from 'react-router-dom';
import Breadcrum from '../Components/Breadcrum/Breadcrum';
import ProductDisplay from '../Components/ProductDisplay/ProductDisplay';
import DescriptionBox from '../Components/DescriptionBox/DescriptionBox';
import RelatedProducts from '../Components/RelatedProducts/RelatedProducts';

const Product = () => {
  const { productID } = useParams();
  const { all_products } = useContext(ShopContext);

  // If context not yet loaded
  if (!all_products) {
    return <div>Loading data from context...</div>;
  }

  const product = all_products.find((e) => e.id === Number(productID));

  // If product not found (bad ID)
  if (!product) {
    return <div>Product not found!</div>;
  }

  return (
    <div>
      <Breadcrum product={product} />
      <ProductDisplay product={product}/>
      <DescriptionBox />
      <RelatedProducts />
    </div>
  );
};

export default Product;
