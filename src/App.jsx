import { useState } from 'react'
import "./app.scss"
import Dock from './Components/Dock'
import Nav from './Components/Nav'
import Github from './Components/Window/Github'
import Note from './Components/Window/Note'
import Resume from './Components/Window/Resume'
import Spotify from './Components/Window/Spotify'
import Cli from './Components/Window/Cli'

const App = () => {
  // Track which windows are open. All start closed.
  const [openWindows, setOpenWindows] = useState({
    github: false,
    note: false,
    resume: false,
    spotify: false,
    cli: false,
  })

  // Called by Dock when an icon is clicked
  const openWindow = (name) => {
    setOpenWindows((prev) => ({ ...prev, [name]: true }))
  }

  // Called by Macwindow red dot
  const closeWindow = (name) => {
    setOpenWindows((prev) => ({ ...prev, [name]: false }))
  }

  return (
    <main>
      <Nav />
      <Dock onOpen={openWindow} />

      {openWindows.github  && <Github  onClose={() => closeWindow('github')}  />}
      {openWindows.note    && <Note    onClose={() => closeWindow('note')}    />}
      {openWindows.resume  && <Resume  onClose={() => closeWindow('resume')}  />}
      {openWindows.spotify && <Spotify onClose={() => closeWindow('spotify')} />}
      {openWindows.cli     && <Cli     onClose={() => closeWindow('cli')}     />}
    </main>
  )
}

export default App
