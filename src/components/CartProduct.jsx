import { RiDeleteBin6Line } from "react-icons/ri"; 
import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, decreaseQty, deleteProduct } from '../features/cartSlice';
import { numberSpace } from "../functions/numberSpace";

const CartProduct = () => {
  const product = useSelector(state=>state.cart.cartItems)
  console.log(product);
  const dispatch = useDispatch()
  if(!product.length){
    return (
        <div className="container flex justify-center">
            <p>Mahsulot tanlanmadi !</p>
        </div>
    )
  }
  return (
    <div className='container flex justify-center'>
        <ul className='w-full max-w-[59.375rem] flex flex-col gap-[1.25rem] mb-[2.5rem]'>
            {product.map(p=>(
                <li key={p.id} className='shadow-sm flex rounded-[.5rem]'>
                    <div>
                        <img className='w-[9.375rem] h-[12.5rem] object-cover' src={p.image} alt="" />
                    </div>
                    <div className='w-full py-[1.875rem] px-[1.25rem] flex flex-col justify-between'>
                        <div className='flex justify-between items-center gap-[1.25rem]'>
                            <p>{p.title}. {p.description}</p>
                            <button className="flex gap-[.4375rem] items-center" onClick={()=>dispatch(deleteProduct(p.id))}><RiDeleteBin6Line className="text-[1.25rem]"/> O'chirish</button>
                        </div>
                        <div className='w-full flex items-center justify-between'>
                            <p className='flex gap-[.625rem]'>
                                <span className='text-gray-500'>Kelib chiqishi:</span>
                                <span>{p.origin}</span>
                            </p>
                            <div className="w-full max-w-[8.125rem] flex justify-between items-center bg-gray-200 p-[.3125rem] rounded-[.5rem]">
                                <button onClick={() => dispatch(decreaseQty(p.id))} className="bg-white px-[.625rem] rounded-[.3125rem]">-</button>
                                <p>{p.quantity}</p>
                                <button onClick={() => dispatch(addToCart(p))} className="bg-white px-[.625rem] rounded-[.3125rem]">+</button>
                            </div>
                            <p className='text-primary font-bold'>{p.price=="0" ? "Bepul" : `${numberSpace(p.price*p.quantity)} so'm`}</p>
                            
                        </div>
                        
                    </div>
                </li>

            ))}
        </ul>
    </div>
  )
}

export default CartProduct