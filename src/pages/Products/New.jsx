import React from 'react'
import './Products.css';

const New = () => {
    return (
        <div className='products-container'>
            <div className='products-header'>
                <h1>New</h1>
            </div>
            <div className="products-grid new-products-grid">
                {/* Products will be displayed here */}
            </div>
        </div>
    )
}

export default New;
