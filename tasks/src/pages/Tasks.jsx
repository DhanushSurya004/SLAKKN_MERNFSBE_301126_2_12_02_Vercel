import { Link } from "react-router-dom"
import CategoryLogo from "../components/CategoryLogo"
const Tasks = ({ categories }) => {
  return (
    <>
      <div className="min-h-[calc(100vh-90px)] bg-[#f4f4f4] p-[clamp(24px,6vw,88px)]">
        <div className="mx-auto max-w-[1100px]">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {categories.map(({ name, folder, slug }) => (
              <div className="flex flex-col items-start gap-5 rounded-3xl border border-[#333] bg-[#111] p-[clamp(24px,4vw,40px)] text-white shadow-[0_12px_28px_#0002]" key={folder}>
                <CategoryLogo folder={folder} />
                <div className="text-[1.8rem] font-bold">{name}</div>
                <Link className="inline-flex items-center gap-3 rounded-[10px] bg-white px-[18px] py-[10px] font-semibold text-[#111] no-underline hover:bg-[#dedede] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" to={"/tasks/" + slug}>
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
