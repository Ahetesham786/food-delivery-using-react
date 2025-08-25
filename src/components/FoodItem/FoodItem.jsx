import React, { useContext } from 'react'
import './FoodItem.css'
import { assetss } from '../../assets/assets'
import { StoreContext } from '../../context/StoreContext'

const FoodItem = ({id,name,price,description,image}) => {

const {cartItem,addToCart,removeFromCart} = useContext(StoreContext)


  return (
    <div className='food-item'>
        <div className="food-item-img-container">
            <img className='food-item-image' src={image} alt="" />
            {!cartItem[id]
                ?<img onClick={()=>addToCart(id)} src={assetss.add_icon_white} alt="" className="add" />
                :<div className='food-item-counter'>
                  <img onClick={()=>removeFromCart(id)} src={assetss.remove_icon_red} alt="" />
                  <p>{cartItem[id]}</p>
                  <img onClick={()=>addToCart(id)} src={assetss.add_icon_green} alt="" />
                </div>


            }
        </div>
        <div className="food-item-info">
            <div className="food-item-rating">
                <p>{name}</p>
                <img src={assetss.rating_starts} alt="" />
            </div>
            <p className='food-item-desc'>{description}</p>
            
            <p className="food-item-price">${price}</p>

        </div>
    </div>
  )
}

export default FoodItem