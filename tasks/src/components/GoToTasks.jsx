import { Link } from "react-router-dom"

const GoToTasks = () => {
  return (
    <>
      <div className="mt-6">
        <Link to="/tasks" className="inline-flex items-center gap-3 rounded-[10px] bg-white px-[18px] py-[10px] font-semibold text-[#111] no-underline hover:bg-[#dedede] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Go to Task <span aria-hidden="true">→</span></Link>
      </div>
    </>
  )
}

export default GoToTasks
