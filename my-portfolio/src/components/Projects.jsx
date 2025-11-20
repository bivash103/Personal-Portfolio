import React from 'react'
import car from '../assets/assets/Carss.webp';
import weather from '../assets/assets/tic-tac-toe.png';
import portfolio from '../assets/assets/personal.jpg';


const Projects = () => {
  return (
    <div id='projects' className='w-full md:mt-50 md:mb-10 md:pt-30 mt-10 mb-8 pt-10'>

          <h1 className='mx-auto text-center font-semibold md:text-3xl text-2xl
         underline underline-offset-7 decoration-2 text-teal-600 '>Projects</h1>
         
         <div className='flex flex-col md:flex-row flex-wrap md:flex-nowrap justify-center items-center mt-15 gap-10 '>

            <div className='shadow-xl px-5 py-2 bg-slate-400/20 rounded-lg pt-5 cursor-pointer
            hover:scale-90 transition-all duration-500'>
              <a href='https://car-rental-chi-one.vercel.app/' target='_blank'>
                <img className='w-[300px] h-[200px] object-cover
                rounded-lg border border-slate-500' src={car}/>
              </a>
              <p className='font-bold text-center px-4 py-2 text-lg text-teal-600
              '>CarRental Website</p>
            </div>
            <div className='shadow-xl px-5 py-2 bg-slate-400/20 rounded-lg pt-5 cursor-pointer
            hover:scale-90 transition-all duration-500'>
            <a href='http://127.0.0.1:5500/' target='_blank'>
                 <img className='w-[300px] h-[200px] object-cover 
               rounded-lg border border-slate-500' src={weather}/>
            </a>
              <p className='font-bold text-center px-4 py-2 text-lg text-teal-600'>Tic-Tac-Toe App</p>
            </div>
            <div className='shadow-xl px-5 py-2 bg-slate-400/20 rounded-lg pt-5 cursor-pointer
            hover:scale-90 transition-all duration-500'>
            <a href='http://localhost:5173/' target='_blank'>
                <img className='w-full max-w-[300px] max-h-[200px] object-cover
              rounded-lg border border-slate-500'  src={portfolio}/>
            </a>
              <p className='font-bold text-center px-4 py-2 text-lg text-teal-600'>Portfolio</p>
            </div>
          
         </div>
    </div>
  )
}

export default Projects
