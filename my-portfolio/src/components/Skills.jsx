import React from 'react'
import { FaHtml5 } from "react-icons/fa";
import { SiCss3 } from "react-icons/si";
import { SiJavascript } from "react-icons/si";
import { FaReact } from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";
import { FaNodeJs } from "react-icons/fa";
import { SiMongodb } from "react-icons/si";
import mernImg from '../assets/assets/mern.png';

const Skills = () => {

  const skill = [
     
    {name:"HTML", logo: <FaHtml5/>, percent:"90%"},
    {name:"CSS", logo:<SiCss3/>, percent:'80%'},
    {name:"Java Script", logo:<SiJavascript/>, percent:'60%'},
    {name:"React", logo:<FaReact/>, percent:'75%'},
    {name:"Tailwindcss", logo:<RiTailwindCssFill/>, percent:'75%'},
    {name:"Node Js", logo:<FaNodeJs/>, percent:'70%'},
    {name:"Mongo DB", logo:<SiMongodb/>, percent:'70%'},
  ]

  return (
    <div id='skills' className='w-full md:mt-50 md:mb-30 md:pt-10 mt-20 mb-3 pt-4'>

          <h1 className='mx-auto text-center font-semibold md:text-3xl text-2xl
         underline underline-offset-7 decoration-2 text-teal-600 '>Skills</h1>


         <div className='flex flex-col md:flex-row md:items-center justify-center 
          mx-auto gap-15 w-full max-w-[1000px] mt-8'>

            {/* left part */}
            <div>
                <p className='font-semibold text-xl text-slate-700'>Profesional Skills</p>
                <p className='text-gray-500 text-sm mt-4'>Full-stack developer specializing in 
                  the MERN (MongoDB, Express, React, Node.js) ecosystem.</p>
                
                <div className='mt-8'>
                  {
                    skill.map((item, idx)=>(
                      <div key={idx} className='flex  justify-between items-center mt-6 shadow-lg py-2.5
                      font-semibold text-slate-700 bg-no-repeat bg-bottom-left px-2 text-lg'
                      
                      style={{
                        backgroundImage: "linear-gradient(#090979, #090979)", // underline color
                        backgroundSize: `${item.percent} 3.5px`                 // underline width = percentage
                      }}
                      
                      >
                          <div className='flex flex-row items-center gap-4 '>
                            {item.logo}
                            <p>{item.name}</p>
                          </div>
                          <div>
                            {item.percent}
                          </div>
                      </div>
                    ))
                  }
                </div>
                
            </div>

            {/* right part */}
            <div>
                  <img className='mx-auto w-75 h-75 sm:90 sm:90 md:w-[550px] md:h-[550px] objective-cover' src={mernImg}/>
            </div>

         </div>
      
    </div>
  )
}

export default Skills
