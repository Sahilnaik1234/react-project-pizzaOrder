import React, { useState } from 'react'
 
function Cart({ selectedPizza, selectedSize, totalItems }) {
 const [total,setTotal]=useState(0);
  const totalPrice = totalItems.reduce((sum, item) => {
    return sum + item.sizes[selectedSize];
  }, 0);
    return (
        <div>
            <h2>Your Order Summary</h2>
            <p>Total Items in Cart: {totalItems.length}</p>
            <ul>
                {totalItems.map((item, index) => (
                    <li key={index}>{item.name} - Size: {selectedSize} - Price : {item.sizes[selectedSize]}</li>
                ))}
            </ul>
           <p>TotalPrice:{totalPrice}</p>
        </div>
    )
}
 
export default Cart