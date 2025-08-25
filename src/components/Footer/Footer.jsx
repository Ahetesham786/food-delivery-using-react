import React from 'react'
import './Footer.css'
import { assetss } from '../../assets/assets'

const Footer = () => {
    return (
        <div className='footer' id='footer'>
            <div className="footer-content">
                <div className="footer-content-left">
                    <img src={assetss.logo} alt="" />
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo id commodi modi repudiandae. Impedit natus soluta, atque omnis ipsum temporibus laborum nobis perspiciatis. Eius facilis animi sapiente consequatur laboriosam quibusdam veniam a dolorum maxime quasi impedit.</p>
                    <div className="footer-social-icons">
                        <img src={assetss.facebook_icon} alt="" />
                        <img src={assetss.twitter_icon} alt="" />
                        <img src={assetss.linkedin_icon} alt="" />

                    </div>
                </div>
                <div className="footer-content-center">
                    <h2>COMPANY</h2>
                    <ul>
                        <li>Home</li>
                        <li>About Us</li>
                        <li>Delivery</li>
                        <li>Privacy Policy</li>
                    </ul>
                </div>
                <div className="footer-content-right">
                    <h2>Get In Touch
                    </h2>
                    <ul>
                        <li>+7843053578</li>
                        <li>contact@tomato.com</li>
                    </ul>
                </div>

            </div>
            <hr/>
            <p className='footer-copy-right'> Copyright 2025 @ Tomato.com - All Rights Reserved</p>
        </div>
    )
}

export default Footer