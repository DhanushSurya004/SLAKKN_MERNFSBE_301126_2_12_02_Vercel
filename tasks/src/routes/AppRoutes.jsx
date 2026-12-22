import { Route, Routes } from "react-router-dom"
import Home from "../pages/Home"
import Tasks from "../pages/Tasks"
import TaskCategory from "../pages/TaskCategory"
import Day8 from "../pages/react/Day8"
import Day9 from "../pages/react/Day9"

const AppRoutes = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/tasks/:slug" element={<TaskCategory />} />
        <Route path="/tasks/react/day-8" element={<Day8 />} />
        <Route path="/tasks/react/day-9" element={<Day9 />} />
      </Routes>
    </>
  )
}

export default AppRoutes
