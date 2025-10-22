import { BsFillCartPlusFill } from "react-icons/bs"; 
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useLoaderData } from 'react-router-dom'
import { addToCart, decreaseQty } from '../features/cartSlice'
import { numberSpace } from "../functions/numberSpace";

const ProductsList = () => {

  const products = useLoaderData()

  const { cartItems } = useSelector(state => state.cart)
  const dispatch = useDispatch()
  

  return (
    <div className='container mb-[3.125rem]'>
            <ul className='grid grid-cols-5 gap-[1.25rem] max-lg:grid-cols-4 max-md:grid-cols-3 max-sm:grid-cols-2'>
                {products.map(p=>{
                  const product = cartItems.find(pr => pr.id === p.id)
                  return (
                    <li className='shadow-sm rounded-[.5rem] group' key={p.id}>
                        <Link to={`/${p.id}`} className='block'>
                            <div className="overflow-hidden rounded-t-[.5rem]">
                               <img className='h-[18.75rem] w-full object-cover group-hover:scale-110 transform duration-500' src={p.image} alt="" />
                            </div>
                            <div className='p-[.625rem] flex flex-col gap-[.5rem]'>
                               <p className='font-semibold text-primary'>{p.price=="0" ? "Bepul" : `${numberSpace(p.price)} so'm`}</p>
                               <p>{p.title}</p>
                               {!product ? (
                                  <button onClick={(e)=>{e.preventDefault(), dispatch(addToCart(p))}} className='add-btn'>Savatga <BsFillCartPlusFill className="text-[1rem]"/></button>
                               ) : (
                                  <div className="plus-minus">
                                      <button onClick={(e) => {e.preventDefault(), dispatch(decreaseQty(p.id))}} className="bg-white px-[.625rem] rounded-[.3125rem]">-</button>
                                      <p>{product.quantity}</p>
                                      <button onClick={(e) => {e.preventDefault(), dispatch(addToCart(p))}} className="bg-white px-[.625rem] rounded-[.3125rem]">+</button>
                                  </div>
                                )
                               }
                            </div>
                        </Link>
                    </li>
                )})}
            </ul>
    </div>
  )
}

export default ProductsList