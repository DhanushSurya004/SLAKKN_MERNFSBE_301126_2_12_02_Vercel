import { Link } from "react-router-dom"

const GoToTasks = () => {
  return (
    <>
      <div className="mt-6">
        <Link to="/tasks" className="inline-flex items-center gap-3 rounded-xl bg-white px-5 py-2.5 font-semibold text-neutral-950 no-underline hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Go to Task <span aria-hidden="true">→</span></Link>
      </div>
    </>
  )
}

export default GoToTasks
