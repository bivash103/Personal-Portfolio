import React from 'react'

const Contact = () => {
  return (
    <div id='contacts' className='w-full md:mt-60 md:mb-40 md:pt-20 mt-15 pt-5 mb-8'>

      <h1 className='mx-auto text-center font-semibold text-3xl
      underline underline-offset-7 decoration-2 text-teal-600 '>Contact</h1>

     <form>
            <div className="flex flex-col items-center mt-15 ">

                  <div className="w-full max-w-[400px] shadow-lg px-10 py-4
                  rounded-lg ">
                        <input type="text" className="w-full px-5 py-2 border mt-5
                        rounded-md" placeholder='Name' />
                        <input type="email" className="w-full px-5 py-2 border mt-5
                        rounded-md"
                        placeholder='Email' />

                        <textarea className="w-full max-w-[400px] h-24 border mt-5
                        rounded-md" placeholder='   Say Something....'></textarea>
                        <button className='mt-5 px-8 py-2.5 bg-blue-600 text-white
                        rounded-lg font-semibold text-sm hover:bg-blue-700 cursor-pointer
                        '>Send</button>
                  </div>

            
            </div>
            
            
            
      </form>
      
    </div>
  )
}

export default Contact
