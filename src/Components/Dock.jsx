import './dock.scss'

const Dock = ({ onOpen }) => {
  return (
    <div>
      <footer className='dock'>
        <div className="icon github"   onClick={() => onOpen('github')}  title="GitHub">
          <img src="/doc-icons/github.svg" alt="GitHub" />
        </div>
        <div className="icon notes"    onClick={() => onOpen('note')}    title="Notes">
          <img src="/doc-icons/note.svg" alt="Notes" />
        </div>
        <div 
        onClick={()=>{window.open("https://calendar.google.com/","_blank")}}
        className="icon calender" title="Calendar">
          <img src="/doc-icons/calender.svg" alt="Calendar" />
        </div>
        <div className="icon pdf"      onClick={() => onOpen('resume')}  title="Resume">
          <img src="/doc-icons/pdf.svg" alt="Resume" />
        </div>
        <div className="icon spotify"  onClick={() => onOpen('spotify')} title="Spotify">
          <img src="/doc-icons/spotify.svg" alt="Spotify" />
        </div>
        <div 
         onClick={()=>{window.open("mailto:saurabhvermaara@gmail.com","_blank")}}
        className="icon mail"     title="Mail">
          <img src="/doc-icons/mail.svg" alt="Mail" />
        </div>
        <div 
         onClick={()=>{window.open("https://www.linkedin.com/in/saurabhv8/","_blank")}}
        className="icon link"     title="Link">
          <img src="/doc-icons/link.svg" alt="Link" />
        </div>
        <div className="icon cli"      onClick={() => onOpen('cli')}     title="Terminal">
          <img src="/doc-icons/cli.svg" alt="Terminal" />
        </div>
      </footer>
    </div>
  )
}

export default Dock
