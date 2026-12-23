import { Route, Routes } from "react-router-dom"
import Home from "../pages/Home"
import Tasks from "../pages/Tasks"
import TaskCategory from "../pages/TaskCategory"
import Day8 from "../pages/react/Day8"
import Day9 from "../pages/react/Day9"
import Day10 from "../pages/react/Day10"

const categories = [
  { name: "JavaScript", folder: "JS", slug: "javascript", days: [2, 4, 7, 8] },
  { name: "React", folder: "React", slug: "react", days: [2, 3, 4, 5, 6, 7, 8, 9, 10] },
]

const AppRoutes = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tasks" element={<Tasks categories={categories} />} />
        <Route path="/tasks/:slug" element={<TaskCategory categories={categories} />} />
        <Route path="/tasks/react/day-8" element={<Day8 />} />
        <Route path="/tasks/react/day-9" element={<Day9 />} />
        <Route path="/tasks/react/day-10" element={<Day10 />} />
      </Routes>
    </>
  )
}

export default AppRoutes
