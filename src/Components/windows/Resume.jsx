import React from 'react'
import MacWindow from "./MacWindow";
import './resume.scss'

const Resume = ({ setwindowsState, windowName }) => {
  return (
    <div>
      <MacWindow windowName={windowName} setwindowsState={setwindowsState}>
        <div className="resume-window">
          <iframe
            src="/Payal_Resume .pdf"
            frameBorder="0" />
        </div>
      </MacWindow>
    </div>
  )
}

export default Resume
