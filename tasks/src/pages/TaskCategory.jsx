import { Link, useParams } from "react-router-dom"
import CategoryLogo from "../components/CategoryLogo"

const TaskCategory = ({ categories }) => {
  const { slug } = useParams()
  const category = categories.find((item) => item.slug === slug)
  const repository = "https://github.com/DhanushSurya004/SLAKKN_MERNFSBE_301126_2_12_02"
  const commit = "e045b4cb873b161e058edad526ca904fd7273a20"

  return (
    <>
      <div className="min-h-screen bg-neutral-100 p-5 md:p-10 lg:p-14">
        <div className="mx-auto w-full max-w-6xl rounded-3xl border border-neutral-700 bg-neutral-950 p-5 md:p-10 text-white shadow-xl">
          {category && (
            <>
              <div className="mb-9 flex items-center gap-4 md:gap-6">
                <CategoryLogo folder={category.folder} />
                <div className="text-2xl md:text-4xl font-bold leading-tight">{category.name} Tasks</div>
              </div>
              <div className="grid grid-cols-1 gap-7">
                {category.days.map((day) => (
                  <div className="overflow-hidden rounded-xl" key={day}>
                    {category.slug === "react" && day >= 8 ? (
                      <Link className="flex min-h-24 items-center justify-center rounded-xl bg-white p-6 text-2xl md:text-3xl font-bold text-neutral-950 no-underline hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-5 focus-visible:outline-neutral-950" to={"/tasks/react/day-" + day}>
                        Day {day}
                      </Link>
                    ) : (
                    <a
                      className="flex min-h-24 items-center justify-center rounded-xl bg-white p-6 text-2xl md:text-3xl font-bold text-neutral-950 no-underline hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-5 focus-visible:outline-neutral-950"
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
          <div className="mt-9">
            <Link className="inline-flex items-center gap-3 rounded-xl bg-white px-5 py-2.5 font-semibold text-neutral-950 no-underline hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" to="/tasks">Back to Tasks</Link>
          </div>
        </div>
      </div>
    </>
  )
}

export default TaskCategory
