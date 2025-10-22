import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: "cart",
    initialState: {cartItems: JSON.parse(localStorage.getItem('products')) || []},
    reducers:{
        addToCart: (state, action)=>{
            const product = state.cartItems.find(p=>p.id==action.payload.id)
            if(product){
                product.quantity+=1
                localStorage.setItem('products', JSON.stringify(state.cartItems))
            }else{
                state.cartItems.push({...action.payload, quantity:1})
                localStorage.setItem('products', JSON.stringify(state.cartItems))
            }
        },
        decreaseQty: (state, action) => {
            const product = state.cartItems.find(p => p.id === action.payload)
            if (product) {
                if (product.quantity > 1) {
                    product.quantity -= 1
                    localStorage.setItem('products', JSON.stringify(state.cartItems))
                } else {
                    state.cartItems = state.cartItems.filter(p => p.id !== action.payload)
                    localStorage.setItem('products', JSON.stringify(state.cartItems))
                }
            }
        },
        deleteProduct: (state, action)=>{
            state.cartItems = state.cartItems.filter(p => p.id !== action.payload)
            localStorage.setItem('products', JSON.stringify(state.cartItems))
        }
    }
})

export const {addToCart, decreaseQty, deleteProduct} = cartSlice.actions
export default cartSlice.reducer