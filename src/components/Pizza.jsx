import React from 'react'
 
function Pizza({ selectedPizza, selectedSize }) {
    const { name, description, image } = selectedPizza || {};
    return (
 
        <div className='pizza'>
            <h2>{name}</h2>
            <p>{description}</p>
            <img  src={image} alt="pizza-img" width="100px" height="100px"/>
        </div>
    )
}
export default Pizza;