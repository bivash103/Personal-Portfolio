import React from 'react'
import bivImage from '../assets/assets/biv.jpeg';
const About = () => {
  return (
    <div id='about' className='w-full md:mt-50 md:mb-20 md:pt-10 mt-18 pt-4'>

        <div className='overflow-x-hidden w-full'>

             <h1 className='mx-auto text-center font-semibold text-3xl md:text-4xl
         underline underline-offset-7 decoration-2 text-teal-600'>About</h1>

         <div className='flex flex-col md:flex-row justify-center md:items-center gap-8 md:gap-0 md:mt-20
         items-start mt-11 '>
              
              <img className='mx-auto w-40 h-60 sm:w-48 sm:h-72 md:w-[300px] md:h-[410px] rounded-md object-cover object-top' src={bivImage}/>
             

              <div className='w-full md:w-[45%] flex flex-col justify-center items-start '>
                
                <div>
                  <p className='font-semibold text-2xl text-slate-700'>I' am Bivash</p>
                </div>
            
                
                  <p className='mt-1 md:mt-4 text-sm md:text-lg text-slate-600'>Full-stack developer specializing in 
                  the MERN (MongoDB, Express, React, Node.js) ecosystem. 
                  I excel at translating wireframes into polished, pixel-perfect 
                  frontends and designing RESTful APIs that power highly available 
                  applications.</p>
               
  
              </div>
         </div>

        </div>
    </div>
  )
}

export default About
