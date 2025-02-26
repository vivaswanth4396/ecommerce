import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import ShopContext from '../context/ShopContext';
import { useContext } from 'react';
import { assets } from '../assets/assets';
import RelatedProducts from '../components/RelatedProducts';
export default function Product() {
  const { productId } = useParams();
  const [productData, setProductData] = useState(false);
  const { products, currency ,addToCart} = useContext(ShopContext)
  const [image, setImage] = useState('');
  const fetchProductData = async () => {
    const product = products.find(product => product._id === productId);
    if (product) {
      setProductData(product);
      setImage(product.image[0]); // Default image
    }
  }
  const [size, setSize] = useState('');
  useEffect(() => {
    fetchProductData();
  }, [productId, products])
  return productData ? (
    <div className='border-t-2  pt-10 transition-opacity ease-in during-500 opacity-100'>
      <div className='flex gap-12 sm:gap-12 flex-col sm:flex-row'>
        <div className='flex-1  flex flex-col-reverse gap-3 sm:flex-row'>
          <div className='flex sm:flex-col overflow-x-auto justify-between sm:justify-normal sm:w-[18.7%] w-full'>
            {productData.image.map((item, index) => (
              <img
                onClickCapture={() => setImage(item)}
                key={index}
                onClick={() => setImage(item)}
                src={item}
                alt=""
                className='w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer'
              />
            ))}
          </div>
          <div className='w-full sm:w-[80%'>
            <img src={image} className='w-full h-auto' alt="" />
          </div>
        </div>
        <div className='flex-1 '>
          <h1 className='font-medium text-2xl mt-2'>{productData.name}</h1>
          <div className='flex items-center gap-1 mt-2'>
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_dull_icon} alt="" className="w-3 5" />
            <p className='pl-2'>(122)</p>
          </div>
          <p className='mt-5 text-3xl font-medium'>{currency}{productData.price}</p>
          <p className='mt-5 text-gray-500 md:w-4/5'>{productData.description}</p>
          <div className='flex flex-col gap-4 my-8'>
            <p>Select Size</p>
            <div className='flex  gap-2'>
              {productData.sizes.map((item, index) => {
                return <button onClick={() => setSize(item)} key={index} className={`border ${item === size ? 'border-orange-500' : ''} py-2 px-4 bg-gray-100`} >{item}</button>
              })}
            </div>
          </div>
          <button onClick={()=>addToCart(productData._id,size)} className='bg-black text-white px-8 py-3 text-sm active:bg-gray-700'>ADD TO CART</button>
          <hr className='mt-8 sm:w-4/5' />
          <div className="text-sm text-gray-500 mt-5 flex flex-col gap-1">
            <p>100% Original Product</p>
            <p>Cash On Delivery On this product</p>
            <p>Easy return and exchange policy with in 7 days</p>
          </div>
        </div>
      </div>
      <div className='mt-20'>
        <div className='flex '>
          <b className='border px-5 py-3 text-sm'>Description</b>
          <p className='border px-5 py-3 text-sm'>Reviews (122)</p>
        </div>
        <div className="flex flex-col gap-4 border px-6 py-6 text-sm text-gray-500">
          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Non quaerat repudiandae possimus inventore ab accusantium magni ex, consequuntur sit ut similique error, eligendi reprehenderit esse aperiam ad est vitae expedita!</p>
          <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptas tenetur modi, tempora ratione, numquam molestias corrupti quo doloremque optio dicta animi rem expedita facilis saepe cum mollitia aperiam minus amet.</p>
        </div>
      </div>
      <RelatedProducts category={productData.category} subcategory={productData.subcategory}/>
    </div>
  ) : <div className='opacity-0'></div>
}
