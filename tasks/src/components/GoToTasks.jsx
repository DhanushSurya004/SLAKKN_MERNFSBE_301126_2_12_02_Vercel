import { Link } from "react-router-dom"

const GoToTasks = () => {
  return (
    <>
      <div className="task-link-wrap">
        <Link to="/tasks" className="task-link">Go to Task <span aria-hidden="true">→</span></Link>
      </div>
    </>
  )
}

export default GoToTasks
