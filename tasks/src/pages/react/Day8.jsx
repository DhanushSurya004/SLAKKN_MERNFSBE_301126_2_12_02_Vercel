import { useRef, useState } from "react"
import { Link } from "react-router-dom"

const Day8 = () => {
  const [mydata, setMyData] = useState("")
  const [store, setStore] = useState([])
  const [editID, setEditID] = useState(null)
  const nextID = useRef(0)

  const handleChange = (e) => {
    setMyData(e.target.value)
  }

  const handleClick = () => {
    const fruit = mydata.trim()
    if (!fruit) return

    const id = nextID.current++
    setStore((p) => [...p, { id, name: fruit }])
    setMyData("")
  }

  const handleEdit = (data, id) => {
    setMyData(data)
    setEditID(id)
  }

  const handleUpdate = () => {
    const fruit = mydata.trim()
    if (!fruit) return

    setStore((p) => p.map((e) => e.id === editID ? { ...e, name: fruit } : e))
    setMyData("")
    setEditID(null)
  }

  const handleDelete = (id) => {
    setStore((p) => p.filter((e) => e.id !== id))
    if (editID === id) {
      setMyData("")
      setEditID(null)
    }
  }

  return (
    <>
      <div className="min-h-screen bg-neutral-100 p-5 md:p-10 lg:p-14">
        <div className="mx-auto w-full max-w-6xl rounded-3xl border border-neutral-700 bg-neutral-950 p-5 md:p-10 text-white shadow-xl">
          
          <div className="mt-7 flex items-center gap-3">
            <input
              className="min-w-0 flex-1 rounded-xl bg-white px-4 py-3 text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-400"
              type="text"
              value={mydata}
              onChange={handleChange}
              placeholder="Enter a fruit"
              aria-label="Fruit name"
            />
            {editID === null ? (
              <button className="rounded-xl bg-white px-5 py-3 font-semibold text-neutral-950 enabled:cursor-pointer disabled:cursor-default disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-400" type="button" onClick={handleClick} disabled={!mydata.trim()}>Add</button>
            ) : (
              <button className="rounded-xl bg-white px-5 py-3 font-semibold text-neutral-950 enabled:cursor-pointer disabled:cursor-default disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-400" type="button" onClick={handleUpdate} disabled={!mydata.trim()}>Update</button>
            )}
          </div>
          <div className="mt-6 grid gap-4">
            {store.map((e) => (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-neutral-700 bg-neutral-800 p-4" key={e.id}>
                <div className="text-xl font-semibold break-words">{e.name}</div>
                <div className="flex items-center gap-3">
                  <button className="rounded-xl bg-white px-5 py-3 font-semibold text-neutral-950 enabled:cursor-pointer disabled:cursor-default disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-400" type="button" onClick={() => handleEdit(e.name, e.id)}>Edit</button>
                  <button className="rounded-xl bg-white px-5 py-3 font-semibold text-neutral-950 enabled:cursor-pointer disabled:cursor-default disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-400" type="button" onClick={() => handleDelete(e.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-9">
            <Link className="inline-flex items-center gap-3 rounded-xl bg-white px-5 py-2.5 font-semibold text-neutral-950 no-underline hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" to="/tasks/react">Back to React</Link>
          </div>
        </div>
      </div>
    </>
  )
}

export default Day8
