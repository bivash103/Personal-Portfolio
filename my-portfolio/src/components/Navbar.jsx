import React, { useState, useEffect } from 'react';
import { RxHamburgerMenu } from "react-icons/rx";

const Navbar = () => {

  const [active, setActive] = useState('Home');
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", path: "#home" },
    { name: "About", path: "#about" },
    { name: "Skills", path: "#skills" },
    { name: "Projects", path: "#projects" },
    { name: "Contact", path: "#contacts" },
  ];

  // 🔒 Disable background scroll when mobile menu open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden"; // stop scrolling
    } else {
      document.body.style.overflow = "auto"; // allow scrolling
    }
  }, [open]);

  return (
    <>
      <div className="w-full">

        <div className="flex justify-between items-center mt-6">
          <p className="text-2xl font-semibold text-blue-950/70 uppercase">
            Bivash
          </p>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-14">
            {links.map((item) => (
              <a
                key={item.name}
                onClick={() => setActive(item.name)}
                href={item.path}
                className={`text-lg text-slate-500 font-semibold 
                ${
                  active === item.name
                    ? 'underline underline-offset-[8px] decoration-2'
                    : 'hover:text-teal-500 transition-all duration-300 hover:scale-110'
                }`}
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Icon */}
          <div className="md:hidden">
            <button
              onClick={() => setOpen(!open)}
              className="text-2xl z-50 relative"
            >
              <RxHamburgerMenu />
            </button>

            {/* Mobile Menu Panel */}
            <div
              className={`md:hidden flex flex-col gap-4 pt-[60px]
              fixed top-0 right-0 h-full bg-white w-64
              ${open ? "translate-x-0" : "translate-x-full"}
              transform transition-all duration-300 shadow-lg px-8 py-4 z-40`}
            >
              {links.map((item) => (
                <a
                  key={item.name}
                  onClick={() => {
                    setActive(item.name);
                    setOpen(false);
                  }}
                  href={item.path}
                  className={`text-lg text-slate-600 font-semibold 
                  ${active === item.name ? 'text-teal-600' : 'hover:text-teal-500'}
                  `}
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Border */}
      <div className="border-b border-slate-100 w-full mx-auto mb-3 pb-4"></div>
    </>
  );
};

export default Navbar;
