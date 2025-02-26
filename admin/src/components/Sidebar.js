import React from 'react'
import { Link } from 'react-router-dom'
import {assets} from '../assets/assets'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
export default function Sidebar() {
    const location = useLocation()
  return (
    <div className='w-[18%] min-h-screen border-r-2'>
      <div className='flex flex-col gap-4 pt-6 pl-[20%] text-[15px]'>
        <Link to='/' className={`flex ${location.pathname==='/add'?"bg-red-200":""} items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l`}>
           <img className='w-5 h-5' src={assets.add_icon} alt="" />
           <p className='hidden md:block'>Add Items</p>
        </Link>
        <Link to='/list' className={`flex ${location.pathname==='/list'?"bg-red-200":""} items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l`}>
           <img className='w-5 h-5' src={assets.order_icon} alt="" />
           <p className='hidden md:block'>List Items</p>
        </Link>
        <Link to='/orders' className={`flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l ${location.pathname==='/orders'?"bg-red-200":""}`}>
           <img className='w-5 h-5' src={assets.order_icon} alt="" />
           <p className='hidden md:block'>Orders Items</p>
        </Link>
      </div>
    </div>
  )
}
