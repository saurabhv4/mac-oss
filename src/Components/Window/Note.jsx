import React, { useEffect, useState } from 'react'
import Markdown from 'react-markdown'
import Macwindow from './Macwindow'
import SyntaxHighlighter from 'react-syntax-highlighter';
import { atelierDuneDark } from 'react-syntax-highlighter/dist/esm/styles/hljs';
import './note.scss'
const Note = ({ onClose }) => {
    const [markdown, setmarkdown] = useState(null)
    useEffect(() => {
       fetch("/note.txt")
        .then(res => res.text())
        .then(text =>setmarkdown(text))
    }, [])
  return (
    <Macwindow onClose={onClose}>
        <div className="note-window">
            {markdown ? <SyntaxHighlighter language="typescript" style={atelierDuneDark}>{markdown}</SyntaxHighlighter> : <p>Loading...</p>}
        </div>
    </Macwindow>
  )
}

export default Note