import profile from "../assets/images/dhanush.jpg"
import GoToTasks from "../components/GoToTasks"

const Home = () => {
  return (
    <>
      <div className="flex min-h-[calc(100vh-90px)] items-start justify-center bg-[#f4f4f4] p-[clamp(24px,6vw,88px)]">
        <div className="flex w-full max-w-[1100px] flex-col items-start gap-6 rounded-3xl border border-[#333] bg-[#111] p-[clamp(24px,4vw,48px)] text-white shadow-[0_16px_35px_#0002] sm:flex-row sm:items-center sm:gap-[clamp(24px,4vw,54px)]">
          <div className="w-[150px] shrink-0 overflow-hidden rounded-[18px] border-2 border-white sm:w-[clamp(150px,19vw,230px)]">
            <img className="block aspect-[4/5] w-full object-cover object-top" src={profile} alt="Dhanush Surya Somasundaram" />
          </div>
          <div className="min-w-0">
            <div className="mb-3 text-xs font-bold tracking-[0.16em] text-[#bcbcbc]">ABOUT ME</div>
            <div className="text-[clamp(1.8rem,3.5vw,3rem)] font-bold leading-[1.15]">Dhanush Surya Somasundaram</div>
            <div className="mt-3 break-all text-[#e0e0e0]">ds16062003@gmail.com</div>
            <div className="mt-3 text-[clamp(1rem,1.8vw,1.4rem)] font-semibold text-[#e0e0e0]">Master of Computer Applications</div>
            <div className="mt-3 text-[1.05rem] text-[#bcbcbc]">MongoDB, Express.js, React and Node.js Developer</div>
            <div className="mt-[22px] flex flex-wrap gap-3">
              <a className="rounded-[10px] border border-[#777] px-[14px] py-2 font-semibold text-white no-underline hover:bg-[#303030] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white" href="https://github.com/DhanushSurya004" target="_blank" rel="noreferrer">GitHub</a>
              <a className="rounded-[10px] border border-[#777] px-[14px] py-2 font-semibold text-white no-underline hover:bg-[#303030] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white" href="https://www.linkedin.com/in/dhanush-surya-s-0838b33ab" target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
            <GoToTasks />
          </div>
        </div>
      </div>
    </>
  )
}

export default Home
