import React , { useContext } from 'react';
import { ShopContext } from '../Context/ShopContext';
import { useParams } from 'react-router-dom';

import BredCrums from '../Components/Bredcrums/Bredcrums';
import ProductDisplay from '../Components/ProductDisplay/ProductDisplay';

const Product = () => {
  const { allProducts } = useContext(ShopContext);
  const { productId } = useParams();


const product = allProducts.find((e) => e.id === Number(productId));



  console.log("ProductId:", productId);
  console.log("Product:", product);

  return (
    <div>
      <BredCrums product={product} />
      <ProductDisplay product={product} />
    </div>
  );
};

export default Product;
