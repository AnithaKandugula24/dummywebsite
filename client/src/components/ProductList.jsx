import React from "react";

const ProductList = ({products,deleteProduct}) => {
  return (
    <div>
        {
            products.map((product)=>(
                <div key={product._id}>
                    <img src={product.image} alt={product.title} />
                    <h1>{product.title}</h1>
                    <h3>{product.price}</h3>
                    <h4>{product.description}</h4>
                    <h4>{product.category}</h4>
                    <button onClick={()=>deleteProducts(product._id)}>Delete</button> 
               </div>
            ))
        }
    </div>
  )
}

export default ProductList