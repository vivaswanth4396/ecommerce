import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { backendUrl } from '../App'
import { toast } from 'react-toastify'

export default function List({token}) {

  const [list, setList] = useState([])
  const fetchList = async () => {
    try {
      const response = await axios.get(backendUrl + '/api/products/list')
      if (response.data.success) {
        setList(response.data.products)
      }
      else {
        toast.error(response.data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }
  const handleDelete = async (id)=>{
    try {
      const response = await axios.post(backendUrl+'/api/products/remove',{id},{headers:{'token':token}})
      if(response.data.success){
        toast.success(response.data.message)
        await fetchList()
      }
      else{
        toast.error(response.data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }
  useEffect(() => {
    fetchList()

  }, [])
  return (
    <>
    <p className='mb-2'>All Products List</p>
    <div className='flex flex-col gap-2'>
      <div className='hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center py-1 px-2 border bg-gray-100 text-sm'>
        <b>Imge</b>
         <b>Name</b>
         <b>Category</b> 
         <b>Price</b> 
         <b className='text-center '>Action</b>
      </div>
      {
        list.map((item,index)=>{
          return <div className='grid grid-cols-[1fr_3fr_1fr] md:grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center gap-2 py-1 px-2 border text-sm' key={index}>
            <img className='w-12' src={item.image[0]} alt="" />
            <p>{item.name}</p>
            <p>{item.category}</p>
            <p>${item.prices}</p>
            <p onClick={()=>handleDelete(item._id)} className='text-rigth md:text-center cursor-pointer text-lg'>X</p>
          </div>
        })
      }
    </div>

    </>
  )
}
