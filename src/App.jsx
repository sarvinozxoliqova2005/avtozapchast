import React from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from '../components/Layout';
import HomePages from '../pages/HomePages';
import OnerPages from '../pages/OnerPages';
import LoginPages from '../pages/LoginPages';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Layout/>}>
          <Route index element={<OnerPages/>}/>
          <Route path='login' element={<LoginPages/>}/>
          <Route path='home' element={<HomePages/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App