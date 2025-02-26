import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
export default function About() {
  return (
    <div>
      <div className="text-2xl text-center pt-8 border-t">
        <Title text1={'ABOUT'} text2={'US'}/>
      </div>
      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
        <div className="flex flex-col justify-center gap-6 md:w-2/4">  <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ullam libero, magni sapiente quae corporis nesciunt magnam cupiditate a voluptates doloribus velit. Exercitationem voluptatem temporibus vero cupiditate. Neque delectus a rerum!</p>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus quos, error nam, dolore earum ratione numquam voluptatum dignissimos unde sunt ab sequi architecto eveniet voluptates aliquam. Aperiam dolorum consectetur atque.</p>
        <b className='text-gray-800'>Our Mission</b>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laudantium ex quae nulla dolor aut aliquid sequi adipisci, laboriosam assumenda alias earum voluptate saepe impedit obcaecati nihil doloribus quod quisquam quas!</p>\
        </div>
      

      </div>
      <div className="text-xl ">
        <Title text1={'WHY'} text2={'CHOOSE US'}/>
      </div>
    </div>
  )
}
