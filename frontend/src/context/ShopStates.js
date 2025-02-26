import React, { useEffect, useState } from 'react';
import ShopContext from './ShopContext';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { backendUrl } from '../App';
import axios from 'axios';
export default function ShopStates(props) {
    const [token,setToken] = useState('')
    const navigate = useNavigate();
    const currency = '$';
    const deliverFee = 10;
    const [products,setProducts] = useState([]);
    const [search,setSearch] = useState('')
    const [showSearch,setShowSearch] = useState(false);
    const [cartItems,setCartItems] = useState({});
    useEffect(()=>{
      getProductsData();
    })
    const getCartCount = ()=>{
      let totalCount = 0;
      for(const items in cartItems){
        for(const item in cartItems[items]){
          try {
            if(cartItems[items][item]>0){
              totalCount+=cartItems[items][item];
            }
          } catch (error) {
            
          }
        }
      }
      return totalCount;
    }
    const addToCart = async (itemId,size)=>{
      if(!size){
        toast.error('Please select a size');
        return;
      }
        let cartData = {...cartItems}
        if(cartData[itemId]){
          if(cartData[itemId][size])cartData[itemId][size]+=1;
          else {
            cartData[itemId][size]=1;
          }
        }
        else {
          cartData[itemId] = {};
          cartData[itemId][size] = 1;
        }
        setCartItems(cartData);

        if(token){
          try {
             const response =  await axios.post(`${backendUrl}/api/cart/add`,{itemId,size},{headers:{token}})
            } catch (error) {
             console.log(error.message)
             toast.error(error.message)
          }
        }

    }

    const getCartAmount =  ()=>{
      let totalAmount = 0;
      for(const items in cartItems){
        let itemInfo = products.find(product=>product._id === items)
        for(const item in cartItems[items]){
          try {
            if(cartItems[items][item]>0){
              totalAmount+=itemInfo.price*cartItems[items][item];
            }
          } catch (error) {
            
          }
        }
      } 
      return totalAmount;
    }
    const updateQuantity = async (itemId,size,quantity) =>{
      let cartData = {...cartItems};
      cartData[itemId][size] = quantity;
      setCartItems(cartData);
      if(token){
        try {
          await axios.post(`${backendUrl}/api/cart/update`,{itemId,size,quantity},{headers:{token}})
        } catch (error) {
            console.log(error.message)
            toast.error(error.message
            )
        }
      }
    }

    const getProductsData = async()=>{
      try {
        const response = await axios.get(`${backendUrl}/api/products/list`);
        if(response.data.success){
          setProducts(response.data.products)
        }
        else{
          toast.error(response.data.message)
        }
      } catch (error) {
        
      }
    }

    const getUserCart = async(token)=>{
       try {
        const response = await axios.post(`${backendUrl}/api/cart/get`,{},{headers:{token}})
        if(response.data.success){
          setCartItems(response.data.cartData)
        }
       } catch (error) {
          console.log(error.message)
          toast.error(error.message)
       }
    }

    const value = {
        products,currency,deliverFee,search,setSearch,showSearch,setShowSearch,cartItems,addToCart,getCartCount,updateQuantity,getCartAmount,navigate,token,setToken,setCartItems
    }
    useEffect(()=>{
      if(!token&&localStorage.getItem('token')){
        setToken(localStorage.getItem('token'))
        getUserCart(localStorage.getItem('token'))
      }
    },[])
  return (
    <ShopContext.Provider value={value}>
      {props.children}
    </ShopContext.Provider>
  )
}
