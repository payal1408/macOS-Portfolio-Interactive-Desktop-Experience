import React from 'react'
import { Rnd } from 'react-rnd'
import "./window.scss"
const MacWindow = ({ children, width = "40vw", height = "40vh", windowName, setwindowsState }) => {
    return (
        <div>
            <Rnd
                default={{ width: "40vw", height: "50vh", x: 300, y: 200 }}>
                <div className="window">
                    <div className="nav">
                        <div className="dots">
                            <div onClick={() => setwindowsState(state => ({ ...state, [windowName]: false }))} className="dot red"></div>
                            <div className="dot yellow"></div>
                            <div className="dot green"></div>
                        </div>
                        <div className="title">
                            <p>payalsharma-xyz</p>
                        </div>
                    </div>
                    <div className="main-content">{children}</div>
                </div>

            </Rnd>
        </div>
    )
}

export default MacWindow
