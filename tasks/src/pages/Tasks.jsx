import { Link } from "react-router-dom"
import CategoryLogo from "../components/CategoryLogo"
const Tasks = ({ categories }) => {
  return (
    <>
      <div className="min-h-screen bg-neutral-100 p-6 md:p-10 lg:p-14">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {categories.map(({ name, folder, slug }) => (
              <div className="flex flex-col items-start gap-5 rounded-3xl border border-neutral-700 bg-neutral-950 p-6 md:p-10 text-white shadow-xl" key={folder}>
                <CategoryLogo folder={folder} />
                <div className="text-3xl font-bold">{name}</div>
                <Link className="inline-flex items-center gap-3 rounded-xl bg-white px-5 py-2.5 font-semibold text-neutral-950 no-underline hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" to={"/tasks/" + slug}>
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
