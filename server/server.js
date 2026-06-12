const express=require("express")
const dotenv=require('dotenv').config()
const app=express();//creation of server
const cors=require('cors')
const connectDb=require('./config/db')
const productRoutes=require('./routes/productRoutes')
connectDb()
app.use(express.json())
app.use(cors())
app.use('/api/products',productRoutes)
app.listen(process.env.PORT,() => {
    console.log("server is running on port 3000")
});

