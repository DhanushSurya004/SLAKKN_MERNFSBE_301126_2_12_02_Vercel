import { useState } from "react"
import { Link } from "react-router-dom"

const Task1 = ({ userData, handleChange }) => {
  return (
    <>
      <div className="grid gap-4 rounded-2xl border border-neutral-700 bg-neutral-900 p-6">
        <div className="text-2xl font-bold">Task 1</div>
        <input
          className="w-full rounded-xl bg-white px-4 py-3 text-neutral-950"
          type="text"
          name="userName"
          value={userData.userName}
          onChange={handleChange}
          placeholder="Enter Name"
          aria-label="Name"
          required
        />
        <input
          className="w-full rounded-xl bg-white px-4 py-3 text-neutral-950"
          type="text"
          name="userEmail"
          value={userData.userEmail}
          onChange={handleChange}
          placeholder="Enter Email"
          aria-label="Email"
          required
        />
        <input
          className="w-full rounded-xl bg-white px-4 py-3 text-neutral-950"
          type="text"
          name="userAge"
          value={userData.userAge}
          onChange={handleChange}
          placeholder="Enter Age"
          aria-label="Age"
          required
        />
      </div>
    </>
  )
}

const Task2 = ({ arr }) => {
  return (
    <>
      <div className="grid gap-4 rounded-2xl border border-neutral-700 bg-neutral-900 p-6">
        <div className="text-2xl font-bold">Task 2</div>
        <button className="justify-self-start rounded-xl bg-white px-5 py-3 font-semibold text-neutral-950 hover:bg-neutral-200" type="submit">
          Add Task
        </button>
        <div className="grid gap-4">
          {arr.map((item) => (
            <div className="grid gap-2 break-words rounded-xl border border-neutral-700 bg-neutral-800 p-5" key={item.id}>
              <div className="text-xl font-bold">{item.userName}</div>
              <div>{item.userEmail}</div>
              <div>Age {item.userAge}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

const Day10 = () => {
  const [userData, setUserData] = useState({ userName: "", userEmail: "", userAge: "" })
  const [arr, setArr] = useState([])

  const handleChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value })
  }

  const handleClick = (e) => {
    e.preventDefault()

    const obj = {
      id: Date.now(),
      userName: userData.userName,
      userEmail: userData.userEmail,
      userAge: userData.userAge,
    }

    setArr((prev) => [...prev, obj])
    setUserData({ userName: "", userEmail: "", userAge: "" })
    alert("Task added successfully")
  }

  return (
    <>
      <div className="min-h-screen bg-neutral-100 p-5 md:p-10 lg:p-14">
        <div className="mx-auto w-full max-w-6xl rounded-3xl border border-neutral-700 bg-neutral-950 p-5 text-white shadow-xl md:p-10">
          <form className="grid gap-6" onSubmit={handleClick}>
            <Task1 userData={userData} handleChange={handleChange} />
            <Task2 arr={arr} />
          </form>
          <div className="mt-9">
            <Link className="inline-flex rounded-xl bg-white px-5 py-2.5 font-semibold text-neutral-950 hover:bg-neutral-200" to="/tasks/react">
              Back to React
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}

export default Day10
