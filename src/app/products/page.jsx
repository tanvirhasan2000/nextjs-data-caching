import React from 'react'
import ProductCard from '../components/ProductCard';

const getProduct=async()=>{
    const res = await fetch('http://localhost:5000/products',{cache:"no-store"});
    return res.json();
}

const ProductPage = async() => {
    const products = await getProduct();
   
  return (
    <div>Total products: {products.length}
    <div className='grid grid-cols-3 gap-4'>{
      products.map(product=><ProductCard key={product.id } product={product}></ProductCard>)
    }</div>
    
    </div>
  )
}

export default ProductPage