import './spotify.scss'
import Macwindow from './Macwindow'

const Spotify = ({ onClose }) => {
  return (
    <Macwindow onClose={onClose}>
      <div className="spotify">
        <iframe
          data-testid="embed-iframe"
          style={{ borderRadius: '12px' }}
          src="https://open.spotify.com/embed/artist/2GoeZ0qOTt6kjsWW4eA6LS?utm_source=generator&si=0ca40896cae64c11"
          width="100%"
          height="352"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      </div>
    </Macwindow>
  )
}

export default Spotify