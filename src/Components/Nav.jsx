import React from 'react'
import './nav.scss'
import Datetime from './Datetime'


const Nav = () => {
  return (
    <nav>
        <div className="left">
            <div className="apple-icon">
                <img src="public/navbar-icons/apple.svg" alt="" />
            </div>
            <div className="nav-item">
                <p>Saurabh Verma</p>
                </div>
            <div className="nav-item">
                <p>File</p>
            </div>
            <div className="nav-item">
                <p>Window</p>
            </div>
            <div className="nav-item">
                <p>Terminal</p>
            </div>
        </div>
        <div className="right">
            <div className="wifi-icon">
                <img src="public/navbar-icons/wifi.svg" alt="" />
            </div>
              <div className="nav-item">
                <Datetime />
                </div>

        </div>
    </nav>
  )
}

export default Nav