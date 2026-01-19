'use client'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import { FaSun, FaMoon } from 'react-icons/fa';
const Navbar = () => {
  const { theme, setTheme } = useTheme();
  // Track if user has scrolled from the top
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // If scrolled down more than a small threshold, make navbar solid
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    // Check initial scroll position
    handleScroll();

    window.addEventListener('scroll', handleScroll);

    // Cleanup event listener
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []); // Empty dependency array - only run on mount/unmount

  // Determine navbar styling based on scroll state and theme
  // still and dark = bg-transparent text-white
  // scrolled and dark = bg-black text-white
  // still and light = bg-transparent text-black
  // scrolled and light = bg-white text-black
  const getNavbarClasses = () => {
    if (theme === 'dark' && !isScrolled) {
      return 'bg-transparent text-white';
    } else if (theme === 'dark' && isScrolled) {
      return 'bg-black text-white';
    } else if (theme === 'light' && !isScrolled) {
      return 'bg-transparent text-white';
    } else if (theme === 'light' && isScrolled) {
      return 'text-white bg-black opacity-90';
    }
    // Fallback
    return 'bg-transparent text-black';
  };

  return (
    <nav className={`font-bold flex fixed h-[5rem] top-0 left-0 right-0 z-50 transition-colors duration-300 px-20 ${getNavbarClasses()}`}>
      <div className="container flex gap-4 items-center w-[4/12] text-xl">
        <Link href="/projects">Projects</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/blog">Blog</Link>
      </div>
      <div className="flex items-center justify-center container w-[4/12] text-2xl">
        <h1>Denilson Lopez</h1>
      </div>
      <div className="flex items-center justify-end container w-[4/12]">
        <button 
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className={`font-['Lato'] hover:cursor-pointer`}
        >
          {theme === 'dark' ? <FaSun size={25} /> : <FaMoon size={25} />}
        </button>

      </div>
    </nav>
  )
}

export default Navbar