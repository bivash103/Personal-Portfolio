import React from 'react'
import bivImage from '../assets/assets/biv.jpeg';
import SocialLinks from './SocialLinks';

const Hero = () => {
  return (
    <div className='w-full'>

        <div className='overflow-x-hidden w-full'>
          <div className='flex flex-col md:flex-row justify-around md:items-center md:mt-8 pt-7 md:mb-9
        items-start mt-4 mb-8'>

         {/* left side */}
         <div className='flex flex-col items-start md:gap-8 gap-5'>
            <p className='font-bold text-4xl md:text-5xl'>Hi,</p>
            <p className='font-bold text-4xl md:text-5xl'>I'm <span className='text-teal-600'>Bivash</span></p>
            <p className='font-bold text-4xl md:text-5xl'>Web Developer</p>

            <button className='mt-5 px-8 py-2.5 bg-blue-600 text-white
            rounded-md font-semibold text-sm hover:bg-blue-700 cursor-pointer
            hover:scale-110 transition-all duration-300 '>Resume</button>

            <div className='mt-4'>
              <SocialLinks/>
            </div>


         </div>

         {/* right side */}
         <div className='flex items-center'>
            <img className='w-64 h-64 sm:w-80 sm:h-80 mt-7 md:w-[400px] md:h-[400px] rounded-full object-cover object-top' src={bivImage} />
         </div>

       </div>
        </div>
        


      


       
      
    </div>
  )
}

export default Hero
