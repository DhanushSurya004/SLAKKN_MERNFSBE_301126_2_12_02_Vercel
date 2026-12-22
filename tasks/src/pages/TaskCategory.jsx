import { Link, useParams } from "react-router-dom"
import { categories } from "../taskCategories"
import CategoryLogo from "../components/CategoryLogo"

const TaskCategory = () => {
  const { slug } = useParams()
  const category = categories.find((item) => item.slug === slug)
  const repository = "https://github.com/DhanushSurya004/SLAKKN_MERNFSBE_301126_2_12_02"
  const commit = "e045b4cb873b161e058edad526ca904fd7273a20"

  return (
    <>
      <div className="tasks-page category-page">
        <div className="category-panel">
          {category && (
            <>
              <div className="day-page-heading">
                <CategoryLogo folder={category.folder} />
                <div className="tasks-heading">{category.name} Tasks</div>
              </div>
              <div className="day-card-grid">
                {category.days.map((day) => (
                  <div className="day-card" key={day}>
                    {category.slug === "react" && day >= 8 ? (
                      <Link className="day-card-link" to={"/tasks/react/day-" + day}>
                        Day {day}
                      </Link>
                    ) : (
                    <a
                      className="day-card-link"
                      href={repository + "/tree/" + commit + "/" + category.folder + "/Day%20" + day}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Day {day}
                    </a>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}
          <div className="day-page-back">
            <Link className="category-link" to="/tasks">Back to Tasks</Link>
          </div>
        </div>
      </div>
    </>
  )
}

export default TaskCategory
