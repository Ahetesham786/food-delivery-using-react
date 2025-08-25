import React, { useState } from 'react'
import './Navbar.css'
import { assetss } from '../../assets/assets'
import { Link } from 'react-router-dom'
import { useContext } from 'react'
import { StoreContext } from '../../context/StoreContext'

const navbar = ({ setShowLogin }) => {

    const [menu, setMenu] = useState("home")

    const {getTotalCartAmount} = useContext(StoreContext)

    return (
        <>
            <div className="navbar">
                <Link to='/' ><img src={assetss.logo} alt="" className="logo" /></Link>
                <ul className="navbar-menu">
                    <Link to='/' onClick={() => setMenu("home")} className={menu === "home" ? "active" : ""}>Home</Link>
                    <a href='#explore-menu' onClick={() => setMenu("menu")} className={menu === "menu" ? "active" : ""}>Menu</a>
                    <a href='#app-download' onClick={() => setMenu("mobile-app")} className={menu === "mobile-app" ? "active" : ""}>Mobile-app</a>
                    <a href='#footer' onClick={() => setMenu("contact us")} className={menu === "contact us" ? "active" : ""}>Contact Us</a>
                </ul>
                <div className="navbar-right">
                    {/* <img src={assetss.search_icon} alt="" /> */}
                    <div className="navbar-search-icon">
                        <Link to='/cart' ><img src={assetss.basket_icon} alt="" /></Link>
                        <div className={getTotalCartAmount()===0?"":"dot"}></div>
                    </div>
                    <button onClick={() => setShowLogin(true)}>Sign In</button>
                </div>
            </div>

        </>

    )
}

export default navbar