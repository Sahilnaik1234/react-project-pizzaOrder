import React, { useEffect } from 'react'
import { useState } from 'react';
import Pizza from './Pizza';
import Cart from './Cart';
function Order({ pizzaList }) {
 
    const [pizzaType, setPizzaType] = useState(pizzaList ? pizzaList[0]?.id : null);
    const [pizzaSize, setPizzaSize] = useState('M');
    // const [selectedPizza, setSelectedPizza] = useState(pizzaList?.find(pizza => pizza.id === pizzaType));
    const [totalItems, setTotalItems] = useState([]);
    // const selectedPizza = pizzaList?.find(pizza => pizza.id === pizzaType);
    // useEffect(() => {
    //     const pizza = pizzaList?.find(pizza => pizza.id === pizzaType);
    //     setSelectedPizza(pizza);
    // }, [pizzaType]);
    // console.log('Selected Pizza:', selectedPizza);
    const selectedPizza = pizzaList?.find(pizza => pizza.id === pizzaType);
    return (
 
        <div className="order-page">
            <div className='order'>
                <h2>Order Your Pizza</h2>
                <form onSubmit={(e) => { e.preventDefault(); setTotalItems([...totalItems, selectedPizza]) }}>
 
                    <div>
                        <label htmlFor="pizza-type">Pizza type</label>
 
                        <select id="pizza-type" value={pizzaType} name="pizza-type" onChange={(e) => { setPizzaType(e.target.value) }}>
                            {pizzaList?.map((pizza) => (
                                <option value={pizza.id} key={pizza.id}>{pizza.name}</option>
                            ))}
                        </select>
 
 
                        {selectedPizza && <Pizza selectedPizza={selectedPizza} selectedSize={pizzaSize} />}
 
 
                    </div>
 
                    <div>
                        <label htmlFor="pizza-size">Pizza Size</label>
                        <div>
                            <span>
                                <input type="radio" onChange={(e) => setPizzaSize(e.target.value)} checked={pizzaSize === "S"} id="size-s" name="pizza-size" value="S" />
                                <label htmlFor="size-s">Small</label>
                            </span>
                            <span>
                                <input type="radio" onChange={(e) => setPizzaSize(e.target.value)} checked={pizzaSize === "M"} id="size-m" name="pizza-size" value="M" />
                                <label htmlFor="size-m">Medium</label>
                            </span>
                            <span>
                                <input type="radio" onChange={(e) => setPizzaSize(e.target.value)} checked={pizzaSize === "L"} id="size-l" name="pizza-size" value="L" />
                                <label htmlFor="size-l">Large</label>
                            </span>
 
                        </div>
                    </div>
                    <button type="submit" >Add to Cart</button>
                </form>
 
                <p>Selected: {selectedPizza ? `${selectedPizza.name} - ${pizzaSize}` : 'None'}</p>
 
                <Cart selectedPizza={selectedPizza} selectedSize={pizzaSize} totalItems={totalItems} />
 
            </div>
        </div>
    )
}
 
export default Order
 