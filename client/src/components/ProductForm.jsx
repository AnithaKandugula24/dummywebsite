import React, { useState } from 'react'

const ProductForm = ({addProducts}) => {
    const [formdata,setFromdata] = useState({
        title:"",
        price:"",
        category:"",
        description:"",
        image:""
    })
    const handleChange = (e) =>{
        setFromdata({...formdata,[e.target.name]:e.target.value})
    }
    const handleSubmit = async (e) => {
        e.preventDefault();
        addProducts(formdata)
        setFromdata({
        title:"",
        price:"",
        category:"",
        description:"",
        image:""
    })
    }
  return (
    <div>
        <form onSubmit={handleSubmit}>
            <input type="text" name="title" value={formdata.title} placeholder='Enter title' onChange={handleChange}/>
            <input type="number" name="price" value={formdata.price} onChange={handleChange}/>
            <input type="text" name="category" value={formdata.category} placeholder='Enter category' onChange={handleChange}/>
            <input type="text" name="description" value={formdata.description} placeholder='Enter description' onChange={handleChange}/>
            <input type="text" name="image" value={formdata.image} placeholder='Enter image url' onChange={handleChange}/>
            <button type="submit">Add Product</button>        
        </form>
    </div>
  )
}

export default ProductForm

