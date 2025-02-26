import React, { useEffect } from 'react'
import { useContext } from 'react'
import ShopContext from '../context/ShopContext'
import { useState } from 'react'
import ProductItem from './ProductItem'
import Title from './Title'
export default function RelatedProducts({category,subcategory}) {
    const { products } = useContext(ShopContext)

    const [related,setRelated] = useState([])
    useEffect(()=>{
        if(products.length>0){
            let productsCopy = [...products]
            productsCopy = productsCopy.filter((item)=>{
                return category === item.category
            })
            productsCopy = productsCopy.filter((item)=>{
                return subcategory === item.subcategory
            })
            setRelated(productsCopy.slice(0,5));
        }
    },[products])
  return (
    <div className='my-24'>
      <div className='text-center text-3xl py-2'>
        <Title text1={'RELATED'} text2={"PRODUCTS"}/>
        <div className="grid gird-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
            {related.map((item,index)=>{
                    return < ProductItem key={index} id={item._id} name={item.name} image={item.image} price={item.price}/>
            })}
        </div>
      </div>
    </div>
  )
}
