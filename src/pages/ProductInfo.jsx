import React from 'react'
import { useLoaderData, useParams } from 'react-router-dom'
import { numberSpace } from '../functions/numberSpace'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart, decreaseQty } from '../features/cartSlice'
import { BsFillCartPlusFill } from 'react-icons/bs'

const ProductInfo = () => {
  const {id} = useParams()
  const products = useLoaderData()
  const product = products.filter(p=>p.id==id)

  const { cartItems } = useSelector(state => state.cart)
  const dispatch = useDispatch()
  
  return (
    <div className='container flex justify-center mb-[2.5rem]'>
        {product.map(p=>{
            const product = cartItems.find(pr => pr.id === p.id)
            return (
            <div className='w-full max-w-[62.5rem] shadow-sm rounded-[.5rem]'>
                <div className='flex items-center justify-between'>
                    <img className='w-[28.125rem] h-[32.5rem] rounded-tl-[.5rem] rounded-bl-[.5rem] object-cover' src={p.image} alt="" />
                    <div className='flex flex-col gap-[.5rem] p-[1.25rem]'>
                        <p className='font-semibold text-[1.125rem]'>{p.title}</p>
                        <p>Narxi: {p.price=="0" ? "Bepul" : `${numberSpace(p.price)} so'm`}</p>
                        <p>Mahsulot haqida: {p.description}</p>
                        <p>Kelib chiqishi: {p.origin}</p>
                        <p>Reyting: {p.rate/2}</p>
                        {!product ? (
                            <button onClick={(e)=>{e.preventDefault(), dispatch(addToCart(p))}} className='add-btn self-end w-full max-w-[9.375rem]'>Savatga <BsFillCartPlusFill className="text-[1rem]"/></button>
                            ) : (
                            <div className="plus-minus self-end w-full max-w-[9.375rem]">
                                <button onClick={(e) => {e.preventDefault(), dispatch(decreaseQty(p.id))}} className="bg-white px-[.625rem] rounded-[.3125rem]">-</button>
                                <p>{product.quantity}</p>
                                <button onClick={(e) => {e.preventDefault(), dispatch(addToCart(p))}} className="bg-white px-[.625rem] rounded-[.3125rem]">+</button>
                            </div>
                            )
                        }
                    </div>
                </div>
                
            </div>
            
        )
        })}
    </div>
  )
}

export default ProductInfo