import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './pages/Layout'
import Products from './pages/Products'
import FoodCreate from './pages/FoodCreate'
import FoodUpdate from './pages/FoodUpdate'
import Shop from './pages/Shop'
import ShopUpdate from './pages/ShopUpdate'
import ShopCreate from './pages/ShopCreate'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Layout/>} >
          <Route index element={<Products/>}/>
          <Route path='foodCreate' element={<FoodCreate/>}/>
          <Route path='foodUpdate/:id' element={<FoodUpdate/>}/>
          <Route path='shop' element={<Shop/>}/>
          <Route path='shopUpdate/:id' element={<ShopUpdate/>}/>
          <Route path='shopCreate' element={<ShopCreate/>}/>
        </Route>
      </Routes>
    </div>
  )
}

export default App