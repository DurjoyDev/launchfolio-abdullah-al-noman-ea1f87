"use client";

"use client";
import { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
  
  const [isOpen, setIsOpen] = useState(false);
  

  return (
    <nav className="fixed bottom-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <div className="pointer-events-auto bg-[var(--color-nav-bg)] backdrop-blur-xl border rounded-full px-6 py-3 flex items-center gap-6 shadow-2xl" style={{borderColor:"var(--color-border)"}}>
        <div className="hidden md:flex items-center gap-6 font-medium text-sm">
          <a href="#about" className="nav-link font-medium text-sm transition-colors hover:opacity-80 block md:inline-block py-2 md:py-0">About</a>
            <a href="#gallery" className="nav-link font-medium text-sm transition-colors hover:opacity-80 block md:inline-block py-2 md:py-0">Gallery</a>
            <a href="#education" className="nav-link font-medium text-sm transition-colors hover:opacity-80 block md:inline-block py-2 md:py-0">Education</a>
            <a href="#contact" className="nav-link font-medium text-sm transition-colors hover:opacity-80 block md:inline-block py-2 md:py-0">Contact</a>
          <a href="#contact" className="ml-2 px-4 py-2 rounded-full font-bold text-xs uppercase tracking-wider" style={{background:"#6b7280", color:"#fff"}}>Contact</a>
        </div>
        
        <div className="md:hidden flex items-center gap-4 text-sm font-medium">
          <a href="#hero" className="nav-link">Home</a>
          <a href="#contact" className="nav-link">Contact</a>
          <button className="text-xl ml-2" onClick={() => setIsOpen(!isOpen)} style={{color:"var(--color-heading)"}}>
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="absolute bottom-20 left-4 right-4 pointer-events-auto md:hidden flex justify-center">
          <div className="w-full max-w-sm p-6 rounded-3xl backdrop-blur-xl border shadow-2xl flex flex-col gap-4 text-center font-medium" style={{background:"var(--color-nav-bg)", borderColor:"var(--color-border)"}}>
            <a href="#about" className="nav-link font-medium text-sm transition-colors hover:opacity-80 block md:inline-block py-2 md:py-0">About</a>
            <a href="#gallery" className="nav-link font-medium text-sm transition-colors hover:opacity-80 block md:inline-block py-2 md:py-0">Gallery</a>
            <a href="#education" className="nav-link font-medium text-sm transition-colors hover:opacity-80 block md:inline-block py-2 md:py-0">Education</a>
            <a href="#contact" className="nav-link font-medium text-sm transition-colors hover:opacity-80 block md:inline-block py-2 md:py-0">Contact</a>
          </div>
        </div>
      )}
    </nav>
  );
}