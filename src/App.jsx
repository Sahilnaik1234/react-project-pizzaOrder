import './App.css';
import Header from './components/Header';
import Pizza from './components/Pizza';
import Order from './components/Order';
import PizzaOfTheDay from './components/PizzaOfTheDay';
import { useEffect, useState, useRef } from 'react';
import useFetch from './components/UseFetch';

function App() {
 
  const pizzaList = useFetch('/api/pizzas');
 
  return (
    <>
      <Header />
      <div className="body">
        {pizzaList && <Order pizzaList={pizzaList} />}
      </div>
      <div className="cart">
 
      </div>
      <PizzaOfTheDay />
    </>
  )
}
 
export default App