import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";


//placing order using COD method
const placeOrder = async(req,res)=>{
    try {
        const {userId,items,amount,address} = req.body;
        const orderData = {
            userId,
            items,
            amount,
            address,
            paymentMethod:"COD",
            payment:false,
            date:Date.now()
        }
        const order =await  orderModel.create(orderData)
        await userModel.findByIdAndUpdate(userId,{cartData:{}})
        res.json({success:true,message:'Order Placed Successfully'})
    } catch (error) {
        res.json({success:false,message:error.message})
    }
}

//placing order using STRIPE method
const placeOrderStripe = async(req,res)=>{
    
}

//placing order using RAZORPAY method
const placeOrderRazorpay = async(req,res)=>{
    
}

//All orders data for admin panel
const allOrders = async(req,res)=>{
    try {
        const orders = await orderModel.find({})
        res.json({success:true,orders})
    } catch (error) {
        res.json({success:false,message:error.message})
    }
}

//User Order data for front end
const userOrders = async(req,res)=>{
    try {
        console.log("htting here")
        const {userId} = req.body;
        const orders = await orderModel.find({userId})
        res.json({success:true,orders})
    } catch (error) {
        res.json({success:false,message:error.message})
    }
}

//update order status from admin pannel
const updateStatus = async(req,res)=>{
    try {
        const {orderId,status} = req.body;
        await orderModel.findByIdAndUpdate(orderId,{status})
        res.json({success:true,message:'Status Updated Successfully'})
    } catch (error) {
        res.json({success:false,message:error.message})
    }
}


export {placeOrder,placeOrderStripe,placeOrderRazorpay,allOrders,userOrders,updateStatus}