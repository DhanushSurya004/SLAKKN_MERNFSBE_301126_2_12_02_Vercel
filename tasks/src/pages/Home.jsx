import profile from "../assets/images/dhanush.jpg"
import GoToTasks from "../components/GoToTasks"
import "./Home.css"

const Home = () => {
  return (
    <>
      <div className="home-page">
        <div className="profile-card">
          <div className="profile-photo">
            <img src={profile} alt="Dhanush Surya Somasundaram" />
          </div>
          <div className="profile-details">
            <div className="profile-label">ABOUT ME</div>
            <div className="profile-name">Dhanush Surya Somasundaram</div>
            <div className="profile-degree">Master of Computer Applications</div>
            <div className="profile-role">Aspiring Software Developer</div>
            <div className="profile-links">
              <a href="https://github.com/DhanushSurya004" target="_blank" rel="noreferrer">GitHub</a>
              <a href="https://www.linkedin.com/in/dhanush-surya-s-0838b33ab" target="_blank" rel="noreferrer">LinkedIn</a>
              <a href="mailto:ds16062003@gmail.com">Gmail</a>
            </div>
            <GoToTasks />
          </div>
        </div>
      </div>
    </>
  )
}

export default Home
