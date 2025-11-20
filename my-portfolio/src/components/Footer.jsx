import React from 'react'

const Footer = () => {
  return (
    <footer class="flex flex-col bg-slate-100 items-center justify-around w-full py-16 text-sm text-gray-800/70">
    <div class="flex flex-col md:flex-row items-center gap-5 md:gap-8">
        <a href="#" class="font-medium text-gray-500 hover:text-black transition-all">
            Home
        </a>
        <a href="#about" class="font-medium text-gray-500 hover:text-teal-500 transition-all">
            About
        </a>
        <a href="#skills" class="font-medium text-gray-500 hover:text-teal-500 transition-all">
            Skills
        </a>
        <a href="#projects" class="font-medium text-gray-500 hover:text-teal-500 transition-all">
            Projects
        </a>
        <a href="#contacts" class="font-medium text-gray-500 hover:text-teal-500 transition-all">
            Contact
        </a>
    </div>
    <div class="flex flex-wrap md:flex-nowrap items-center gap-4 mt-8 text-indigo-500">
      
        
        <a href="https://www.linkedin.com/in/bivash-pandey-a60034307/" class="hover:-translate-y-0.5 transition-all duration-300">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6M6 9H2v12h4zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
        </a>
        <a href="#" class="hover:-translate-y-0.5 transition-all duration-300">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
        </a>
        <a href="https://github.com/bivash103" class="hover:-translate-y-0.5 transition-all duration-300">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M9 18c-4.51 2-5-2-7-2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
        </a>
    </div>
    <p class="mt-8 text-center">Copyright © 2025 <a href="https://prebuiltui.com">Bivash</a>. All rights reservered.</p>
    </footer>
  )
}

export default Footer
