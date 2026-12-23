import { Link, useParams } from "react-router-dom"
import CategoryLogo from "../components/CategoryLogo"

const TaskCategory = ({ categories }) => {
  const { slug } = useParams()
  const category = categories.find((item) => item.slug === slug)
  const repository = "https://github.com/DhanushSurya004/SLAKKN_MERNFSBE_301126_2_12_02"
  const commit = "e045b4cb873b161e058edad526ca904fd7273a20"

  return (
    <>
      <div className="min-h-[calc(100vh-90px)] bg-[#f4f4f4] p-[clamp(20px,4vw,56px)]">
        <div className="mx-auto w-full max-w-[1100px] rounded-3xl border border-[#333] bg-[#111] p-[clamp(20px,4vw,48px)] text-white shadow-[0_12px_30px_#0002]">
          {category && (
            <>
              <div className="mb-9 flex items-center gap-[clamp(14px,2vw,24px)]">
                <CategoryLogo folder={category.folder} />
                <div className="text-[clamp(1.5rem,3.5vw,2.75rem)] font-bold leading-[1.15]">{category.name} Tasks</div>
              </div>
              <div className="grid grid-cols-1 gap-7">
                {category.days.map((day) => (
                  <div className="overflow-hidden rounded-xl" key={day}>
                    {category.slug === "react" && day >= 8 ? (
                      <Link className="flex min-h-[88px] items-center justify-center rounded-xl bg-white p-6 text-[clamp(1.5rem,3vw,2rem)] font-bold text-[#111] no-underline hover:bg-[#e8e8e8] focus-visible:outline-2 focus-visible:-outline-offset-5 focus-visible:outline-[#111]" to={"/tasks/react/day-" + day}>
                        Day {day}
                      </Link>
                    ) : (
                    <a
                      className="flex min-h-[88px] items-center justify-center rounded-xl bg-white p-6 text-[clamp(1.5rem,3vw,2rem)] font-bold text-[#111] no-underline hover:bg-[#e8e8e8] focus-visible:outline-2 focus-visible:-outline-offset-5 focus-visible:outline-[#111]"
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
            <Link className="inline-flex items-center gap-3 rounded-[10px] bg-white px-[18px] py-[10px] font-semibold text-[#111] no-underline hover:bg-[#dedede] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" to="/tasks">Back to Tasks</Link>
          </div>
        </div>
      </div>
    </>
  )
}

export default TaskCategory
