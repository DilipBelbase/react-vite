import React from 'react'
import './ProductCard.css'

const ProductCard = () => {
    return (
        <article className='product-card'>
            <div className='product-card_image' aria-hidden="true">
                <span>Product Image</span>
            </div>
            <div className='product-card_content'>
                <p className='product-card_tag'>New Arrival</p>
                <h2 className='product-card_title'>Classic Sneakers</h2>
                <p className='product-card_description'>
                    Lighteweight everyday sneckers with a clean look and a comfortable fit.
                </p>

                <div className="product-card_footer">
                    <span className='product-card_price'>$79.00</span>
                    <button className="product-card_button" type='button'>
                        Add to cart
                    </button>
                </div>

            </div>
        </article>
    )
}

export default ProductCard;