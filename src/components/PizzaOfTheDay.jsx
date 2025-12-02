import { useEffect, useState } from 'react'
import useFetch from './UseFetch';
function PizzaOfTheDay() {
    const PizzaOfTheDay = useFetch('/api/pizza-of-the-day');
   
    // useEffect(() => {
    //     fetch('/api/pizza-of-the-day')
    //         .then((res) => res.json())
    //         .then((data) => setPizzaOfTheDay(data))
    //         .catch((err) => console.error('Error fetching pizza of the day:', err));
    // }, []);
 
 
    console.log("Pizza of the Day:", PizzaOfTheDay);
 
    const { name, image, description } = PizzaOfTheDay || {};
    return (
        <div className='pizza-of-the-day'>
 
            <h2>Pizza of the Day</h2>
            {PizzaOfTheDay ? (
                <div className="pizza-details">
                    <h3>{name}</h3>
                    <p>{description}</p>
                    <img className="pizza-image" src={image} alt="Pizza of the Day" />
                </div>
            )
                :
                (
                    <p>Loading...</p>
                )}
 
        </div>
    )
}
 
export default PizzaOfTheDay;