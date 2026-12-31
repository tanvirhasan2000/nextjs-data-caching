import Link from 'next/link';
import React from 'react'

const ProductCard = ({product}) => {

    const {name,description,category,price,inStock,rating}=product;
    return (
        <div className="card bg-base-100 w-96 shadow-sm">
            <div className="card-body">
                <h2 className="card-title">{name}</h2>
                <p>{category}</p>
                <div className="card-actions justify-end">
                    <Link href={''}> <button className="btn btn-primary">Description</button></Link>
                   
                </div>
            </div>
        </div>
    )
}

export default ProductCard