import React from 'react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';

const SocialLinks = () => {
  return (
    <div className="flex space-x-4">
      
      {/* GitHub Link */}
      <a 
        href="https://github.com/bivash103" 
        target="_blank" 
        rel="noopener noreferrer"
        className=" hover:text-teal-700 transition-all duration-300 hover:scale-110"
        aria-label="GitHub Profile"
      >
        <FaGithub className="w-8 h-8" /> 
      </a>

      {/* LinkedIn Link */}
      <a 
        href="https://www.linkedin.com/in/bivash-pandey-a60034307/" 
        target="_blank" 
        rel="noopener noreferrer"
        className=" hover:text-teal-700 transition-all duration-300 hover:scale-110"
        aria-label="LinkedIn Profile"
      >
        <FaLinkedin className="w-8 h-8" />
      </a>
      
    </div>
  );
};

export default SocialLinks;