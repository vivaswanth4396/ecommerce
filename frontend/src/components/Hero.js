import React from 'react'
import { assets } from '../assets/assets'
export default function Hero() {
    return (
        <div className='flex flex-col sm:flex-row border border-gray-400'>
            <div className='w-full sm:w-1/2 sm:py-0 flex items-center justify-center py-10'>
                <div className='text-[#414141]'>
                    <div className='flex items-center gap-2'>
                        <p className='w-8 h-[2px] md:w-11 bg-[#414141]'></p>
                        <p className='font-medium text-sm md:text-base '>OUR BEST SELLER</p>
                    </div>
                    <h1 className='text-3xl sm:py-3 lg:text-5xl leading-relaxed'>Latest Arrivals</h1>
                    <div className='flex items-center gap-2'>
                        <p className='font-medium text-sm md:text-base '>SHOP NOW</p>
                        <p className='w-8 h-[2px] md:w-11 bg-[#414141]'></p>
                    </div>
                </div>
            </div>
            <img className='w-full sm:w-1/2' alt='hero_img' src={assets.hero_img} />
        </div>
    )
} 
