import React from 'react'
import Card from './Card'
import ProductDate from './ProductDate'

import './ProductItems.css'
import './Card.css'
import './ProductDate.css'

const ProductItems = (props) => {
    
    const handleClick = () => {
        console.log(`Added ${props.title} to cart!`);
    }   
  return (
    <div>
        <Card className="product-item">
            <ProductDate date={props.date} />
            <div className="product-item__description">
                <h2>{props.title}</h2>
            </div>

            <button onClick={handleClick} className='btn'>Add to Cart</button>

        </Card>
    </div>
  )
}

export default ProductItems