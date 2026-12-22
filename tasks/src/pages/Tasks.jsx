import { Link } from "react-router-dom"
import { categories } from "../taskCategories"
import CategoryLogo from "../components/CategoryLogo"
import "./Tasks.css"
const Tasks = () => {
  return (
    <>
      <div className="tasks-page">
        <div className="tasks-container">
          <div className="task-cards">
            {categories.map(({ name, folder, slug }) => (
              <div className="category-card" key={folder}>
                <CategoryLogo folder={folder} />
                <div className="category-name">{name}</div>
                <Link className="category-link" to={"/tasks/" + slug}>
                  Go to Tasks <span aria-hidden="true">→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default Tasks
