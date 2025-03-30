import React from 'react'
import './nav.css'
import {AiOutlineHome} from 'react-icons/ai'
import {AiOutlineUser} from 'react-icons/ai'
import {BiBook} from 'react-icons/bi'
import {RiServiceLine} from 'react-icons/ri'
import {BiMessageSquareDetail} from 'react-icons/bi'
import { useEffect, useState, useRef } from 'react'

const Nav = () => {


  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY < 1200) {
        setActiveNav('#')
      }
      else if (window.scrollY > 1200 && window.scrollY < 1965) {
        setActiveNav('#about')
      }
      else if (window.scrollY > 1965 && window.scrollY < 3468){
        setActiveNav('#experience')
      }
      else if (window.scrollY > 3468 && window.scrollY < 5500){
        setActiveNav('#services')

      }
      
      else if (window.scrollY > 5500 && window.scrollY < 5669){
        setActiveNav('#contact')
      }
    };
  
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const [activeNav, setActiveNav] = useState('#') ;
  return (
    <nav>
      <a href="#" onClick={() => setActiveNav('#')} className={activeNav === '#' ? 'active' : ''}><AiOutlineHome /></a>
      <a href="#about" onClick={() => setActiveNav('#about')} className={activeNav === '#about' ? 'active' : ''}><AiOutlineUser /></a>
      <a href="#experience" onClick={() => setActiveNav('#experience')} className={activeNav === '#experience' ? 'active' : ''}><BiBook /></a>
      <a href="#services" onClick={() => setActiveNav('#services')} className={activeNav === '#services' ? 'active' : ''}><RiServiceLine /></a>
      <a href="#contact" onClick={() => setActiveNav('#contact')} className={activeNav === '#contact' ? 'active' : ''}><BiMessageSquareDetail /></a>
    </nav>
  )
}

export default Nav;