import { useState } from 'react'
import { Rnd } from 'react-rnd'
import './Macwindow.scss'

const Macwindow = ({ children, onClose }) => {
  // When user starts a click on the nav/dots area, briefly block the iframe
  // so the click event reaches our red dot instead of being swallowed by the iframe
  const [blockIframe, setBlockIframe] = useState(false)

  const handleNavMouseDown = () => {
    setBlockIframe(true)
  }

  const handleNavMouseUp = () => {
    // Small delay so the click event fully processes before unblocking
    setTimeout(() => setBlockIframe(false), 200)
  }

  return (
    <Rnd default={{ width: '55vw', height: '40vw', x: 300, y: 200 }}>
      <div className="window">
        <div
          className="nav"
          onMouseDown={handleNavMouseDown}
          onMouseUp={handleNavMouseUp}
        >
          <div className="dots">
            <div className="dot red"    onClick={onClose} style={{ cursor: 'pointer' }} />
            <div className="dot yellow" />
            <div className="dot green"  />
          </div>
          <div className="title">saurabhverma — zsh</div>
        </div>

        {/* Transparent blocker sits over the iframe only during nav interaction */}
        <div className="main-content" style={{ position: 'relative' }}>
          {blockIframe && (
            <div style={{
              position: 'absolute',
              inset: 0,
              zIndex: 9999,
            }} />
          )}
          {children}
        </div>
      </div>
    </Rnd>
  )
}

export default Macwindow
