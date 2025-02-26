import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'
import ShopContext from '../context/ShopContext'
export default function Navbar() {
  const {setShowSearch,getCartCount,navigate,token,setToken,setCartItems} = useContext(ShopContext);
  const handleShow = ()=>{
    setShowSearch(true);
  }
  const handleLogout = ()=>{
    localStorage.removeItem('token');
    setToken('');
    setCartItems({});
    navigate('/login')
  }
  return (
    <div className=''>
      <nav className='flex justify-between items-center p-6'>
       <Link to='/'> <img src={assets.logo} alt='logo' className='w-36' /></Link>
        <div className='flex space-x-4'>
          <Link className='text-xl font-semibold text-gray-500  hover:underline underline-offset-8' to='/'>Home</Link>
          <Link className='text-xl font-semibold text-gray-500 hover:underline underline-offset-8' to='collection'>Collection</Link>
          <Link className='text-xl font-semibold text-gray-500 hover:underline underline-offset-8' to='/about'>About</Link>
          <Link className='text-xl font-semibold text-gray-500 hover:underline underline-offset-8' to='contact'>Contact</Link>
        </div>
        <div className='flex space-x-4'>
          <img onClick={handleShow} src={assets.search_icon} alt='search' className='w-6' />
          <div className="group relative">
           <img src={assets.profile_icon} alt='profile' className='w-6' onClick={()=>token?null:navigate('/login')}/>
            {
              token &&
              <div className='group-hover:block hidden absolute dropdown-menu top-5 right-0 pt-4'>
              <div className='flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded'>
                <p className='cursor-pointer hover:text-black '>My Profile</p>
                <p onClick={()=>navigate('/orders')} className='cursor-pointer hover:text-black '>Orders</p>
                <p onClick={handleLogout} className='cursor-pointer hover:text-black '>Logout</p>
              </div>
            </div>
            }
          </div>
          <Link to='/cart' className='relative'>
            <img src={assets.cart_icon} alt='cart' className='w-6' />
            <p className='absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[8px]'>{getCartCount()}</p>
          </Link>
        </div>
      </nav>
    </div>
  )
}
