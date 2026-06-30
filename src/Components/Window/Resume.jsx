import React from 'react'
import Macwindow from './Macwindow'
import './resume.scss'

const Resume = ({ onClose }) => {
  return (
   <Macwindow onClose={onClose}>
    <div className="resume">
        <iframe src="/Saurabh's1.pdf" frameborder="0"></iframe>
    </div>
   </Macwindow>
  )
}

export default Resume