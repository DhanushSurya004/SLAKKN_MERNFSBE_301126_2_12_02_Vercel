import profile from "../assets/images/dhanush.jpg"
import GoToTasks from "../components/GoToTasks"

const Home = () => {
  return (
    <>
      <div className="flex min-h-screen items-start justify-center bg-neutral-100 p-6 md:p-10 lg:p-14">
        <div className="flex w-full max-w-6xl flex-col items-start gap-6 rounded-3xl border border-neutral-700 bg-neutral-950 p-6 md:p-10 text-white shadow-xl sm:flex-row sm:items-center sm:gap-8 lg:gap-12">
          <div className="w-40 shrink-0 overflow-hidden rounded-2xl border-2 border-white sm:w-48 lg:w-56">
            <img className="block aspect-3/4 w-full object-cover object-top" src={profile} alt="Dhanush Surya Somasundaram" />
          </div>
          <div className="min-w-0">
            <div className="mb-3 text-xs font-bold tracking-widest text-neutral-300">ABOUT ME</div>
            <div className="text-3xl md:text-5xl font-bold leading-tight">Dhanush Surya Somasundaram</div>
            <div className="mt-3 break-all text-neutral-200">ds16062003@gmail.com</div>
            <div className="mt-3 text-base md:text-xl font-semibold text-neutral-200">Master of Computer Applications</div>
            <div className="mt-3 text-lg text-neutral-300">MongoDB, Express.js, React and Node.js Developer</div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a className="rounded-xl border border-neutral-500 px-4 py-2 font-semibold text-white no-underline hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" href="https://github.com/DhanushSurya004" target="_blank" rel="noreferrer">GitHub</a>
              <a className="rounded-xl border border-neutral-500 px-4 py-2 font-semibold text-white no-underline hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" href="https://www.linkedin.com/in/dhanush-surya-s-0838b33ab" target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
            <GoToTasks />
          </div>
        </div>
      </div>
    </>
  )
}

export default Home
