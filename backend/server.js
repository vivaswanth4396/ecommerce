import express from 'express'
import cors from 'cors'
import connectDB from './config/mongodb.js'
import  'dotenv/config.js'
import connectCloudinary from './config/cloudinary.js'
import userRouter from './routes/userRoute.js'
import productRouter from './routes/productRoute.js'
import cartRotuer from './routes/cartRoute.js'
import orderRouter from './routes/orderRoute.js'

//App Config
const app = express()
const port = process.env.PORT || 4000
connectDB()
connectCloudinary()

//middlewares
app.use(cors())
app.use(express.json())

//api endpoints
app.use('/api/user',userRouter)
app.use('/api/products',productRouter)
app.use('/api/cart',cartRotuer)
app.use('/api/order',orderRouter)

app.get('/',(req,res)=>{
    res.send("HELLO WORLD");
})

app.listen(port,()=>{
    console.log("Listening on port ",port);
}) 