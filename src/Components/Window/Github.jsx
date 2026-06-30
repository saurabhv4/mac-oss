import Macwindow from './Macwindow'
import githubdata from '../../assets/github.json'

const Github = ({ onClose }) => {
  return (
    <Macwindow onClose={onClose}>
      <div className="cards">
        {githubdata.map((data) => (
          <div key={data.id} className="card">
            <img src={data.image} alt={data.title} />
            <h3>{data.title}</h3>
            <p>{data.desc}</p>
            <div className="tags">
              {data.tags.map((tag) => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
            <div className="links">
              <a href={data.repo_link} target="_blank" rel="noreferrer">Repo</a>
              <a href={data.demo_link} target="_blank" rel="noreferrer">Demo</a>
            </div>
          </div>
        ))}
      </div>
    </Macwindow>
  )
}

export default Github