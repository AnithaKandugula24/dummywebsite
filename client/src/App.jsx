import { useState } from "react"
import ProductForm from "./components/ProductForm"
import ProductList from "./components/ProductList"
import API from "./services/api"
import { useEffect } from "react"

const App=()=>{
  const [products,setProducts]=useState([])

  const fetchData=async()=>{
    const res=await API.get('/')
    setProducts(res.data)
  }
  useEffect(()=>{
    fetchData()
  },[])

  const addProducts=async ()=>{
    const res=await API.post('/',data)
    fetchData()
  }
  const deleteProducts=async ()=>{
    const res=await API.delete(`/${id}`)
    fetchData()
  }
  return(
    <div>
      <h1>Simple MERN ECOM FULLSTACK</h1>
      <ProductForm addProducts={addProducts} />
      <ProductList products={products} deleteProducts={deleteProducts} />
    </div>
  )
}
export default App

