import React from 'react'
import { FaGithub } from "react-icons/fa";
import { FaStickyNote } from "react-icons/fa";
import { FaRegFilePdf } from "react-icons/fa";
import { FaRegCalendarAlt } from "react-icons/fa";
import { IoIosMail } from "react-icons/io";
import { BsSpotify } from "react-icons/bs";
import { FaLink } from "react-icons/fa";
import { IoLogoWindows } from "react-icons/io";
import "./dock.scss";
import { github } from 'react-syntax-highlighter/dist/esm/styles/hljs';
import Spotify from './windows/Spotify';




const Dock = ({ windowsState, setwindowsState }) => {
    return (
        <footer className='dock'>
            <div onClick={() => {
                setwindowsState(state => ({ ...state, github: true }))
            }} className="icon github"> <FaGithub /></div>

            <div onClick={() => {
                setwindowsState(state => ({ ...state, note: true }))
            }} className="icon note"> <FaStickyNote /></div>


            <div onClick={() => {
                setwindowsState(state => ({ ...state, resume: true }))
            }} className="icon pdf">  <FaRegFilePdf /></div>

            <div onClick={() => {
                window.open("https://calendar.google.com/calendar/u/0/r?pli=1", "_blank")
            }} className="icon calendar"> <FaRegCalendarAlt /></div>

            <div onClick={() => {
                setwindowsState(state => ({ ...state, spotify: true }))
            }} className="icon spotify"> <BsSpotify /></div>
            {/* 
            <div onClick={() => {
                window.open("mailto:payalsharma7554@gmail.com", "_blank")
            }} className="icon mail"><IoIosMail /></div>
            */}
            <div
                className="icon mail"
                onClick={() => {
                    window.open(
                        "https://mail.google.com/mail/?view=cm&fs=1&to=payalsharma7554@gmail.com",
                        "_blank"
                    );
                }}
            >
                <IoIosMail />
            </div>
            <div onClick={() => {
                window.open("https://www.linkedin.com/in/sharmapayal14/", "_blank")
            }} className="icon link"><FaLink /></div>
            <div className="icon windows"><IoLogoWindows /></div>
        </footer>
    )
}

export default Dock
