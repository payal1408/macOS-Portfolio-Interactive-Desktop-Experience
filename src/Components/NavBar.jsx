import React from 'react'
import { FaApple } from "react-icons/fa";
import { FaWifi } from "react-icons/fa";
import './navbar.scss';
import DateTime from './DateTime'

const NavBar = () => {
    return (
        <div>
            <nav>
                <div className="nav-left">
                    <div className="aaple-icon">
                        <FaApple />
                    </div>
                    <div className="nav-item">
                        <p>Payal Sharma</p>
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

                <div className="nav-right">
                    <div className="wifi-icon"> <FaWifi /></div>
                    <div className="nav-item">
                        <DateTime />
                    </div>
                </div>
            </nav>
        </div>
    )
}

export default NavBar
