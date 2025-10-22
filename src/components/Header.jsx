import { GiWatermelon } from "react-icons/gi"; 
import { GiShoppingCart } from "react-icons/gi"; 
import { AiOutlineHeart } from "react-icons/ai"; 
import React from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from "react-redux";

const Header = () => {
  const products = useSelector(state=>state.cart.cartItems)
  return (
    <header className='shadow-md bg-white w-full py-[.625rem] fixed z-100'>
        <div className='container flex justify-between items-center'>
            <Link to={"/"} className='font-bold text-[1.25rem] text-primary flex items-center gap-[.625rem]'><GiWatermelon className="text-[1.875rem]"/> tarvuz market</Link>
            <div className="flex gap-[.9375rem]">
                <Link to={"/cart"} className="btn-hover-gray">
                    <GiShoppingCart className="text-[1.5625rem]"/> Savat {products.length>0?products.length:""}
                </Link>
            </div>
        </div>
    </header>
  )
}

export default Header