import React, { useContext } from 'react';
import { ShopContext } from '../Context/ShopContext';
import { useParams } from 'react-router-dom';
import BredCrums from '../Components/Bredcrums/Bredcrums';
import ProductDisplay from '../Components/ProductDisplay/ProductDisplay';

const Product = () => {
  const { allProducts } = useContext(ShopContext);
  const { productId } = useParams();
  const product = allProducts.find((e) => e.id === Number(productId));

  console.log("productId:", productId);
  console.log("product:", product);

  // ✅ Show message if product not found
//   if (!product) {
//     return <div style={{ padding: '20px', color: 'red' }}>Product not found 😢</div>;
//   }

  return (
    <div>
      <BredCrums product={product} />
      <ProductDisplay product={product} />
    </div>
  );
};

export default Product;
