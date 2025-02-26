import React, { useEffect ,useState} from 'react'
import { useContext } from 'react'
import { assets } from '../assets/assets'
import ShopContext from '../context/ShopContext'
import { useLocation } from 'react-router-dom'
export default function SearchBar() {
    const {search,setSearch,showSearch,setShowSearch} = useContext(ShopContext);
    const [visible, setVisible] = useState(false);
    const location = useLocation();
    useEffect(()=>{
      if(location.pathname==='/collection')setVisible(true);
      else setVisible(false);
    },[location])
  return showSearch&&visible? (
    <div className='bg-gray-50 text-center'>
        <div className="inline-flex item-center justify-center border border-2px border-solid border-black  px-5 my-5 py-2 mx-3 rounded-full w-3/4 sm:w-/2">
            <input value={search} onChange={(e)=>setSearch(e.target.value)} type="text" placeholder='Search' className='flex-1 outline-none bg-inherit text-small'/>
            <img src={assets.search_icon} className='w-4' alt="" />
        </div>
            <img src={assets.cross_icon} className='inline w-3 cursor-pointer' onClick={()=>setShowSearch(false)} alt="" />

    </div>
  ):null
}
