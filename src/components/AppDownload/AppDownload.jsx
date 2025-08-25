import React from 'react'
import './AppDownload.css'
import { assetss } from '../../assets/assets'

const AppDownload = () => {
  return (
    <div className='app-download' id='app-download'>
        <p>For Better Experience Download <br/> Tomato App</p>
        <div className="app-download-platforms">
            <img src={assetss.play_store} alt="" />
            <img src={assetss.app_store} alt="" />
        </div>
    </div>
  )
}

export default AppDownload