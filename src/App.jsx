import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import CartProducts from './pages/CartProducts'
import { URL } from './constants/variables'
import ProductInfo from './pages/ProductInfo'

const App = () => {

  const routes = createBrowserRouter([{
    path: "/",
    element: <MainLayout/>,
    children: [
      {
        index: true,
        element: <Home/>,
        loader: async ()=>{
          const res = await fetch(URL)
          const data = await res.json()
          return data
        }
      },
      {
        path: "/cart",
        element: <CartProducts/>
      },
      {
        path: "/:id",
        element: <ProductInfo/>,
        loader: async ()=>{
          const res = await fetch(URL)
          const data = await res.json()
          return data
        }
      }
    ]
  }])

  return <RouterProvider router={routes}/>
}

export default App