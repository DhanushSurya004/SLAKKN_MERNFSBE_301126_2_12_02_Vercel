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
      <div className="min-h-[calc(100vh-90px)] bg-[#f4f4f4] p-[clamp(20px,4vw,56px)]">
        <div className="mx-auto w-full max-w-[1100px] rounded-3xl border border-[#333] bg-[#111] p-[clamp(20px,4vw,48px)] text-white shadow-[0_12px_30px_#0002]">
          
          <div className="mt-7 flex items-center gap-3">
            <input
              className="min-w-0 flex-1 rounded-[10px] bg-white px-4 py-3 text-[#111] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#aaa]"
              type="text"
              value={mydata}
              onChange={handleChange}
              placeholder="Enter a fruit"
              aria-label="Fruit name"
            />
            {editID === null ? (
              <button className="rounded-[10px] bg-white px-[18px] py-3 font-semibold text-[#111] enabled:cursor-pointer disabled:cursor-default disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#aaa]" type="button" onClick={handleClick} disabled={!mydata.trim()}>Add</button>
            ) : (
              <button className="rounded-[10px] bg-white px-[18px] py-3 font-semibold text-[#111] enabled:cursor-pointer disabled:cursor-default disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#aaa]" type="button" onClick={handleUpdate} disabled={!mydata.trim()}>Update</button>
            )}
          </div>
          <div className="mt-6 grid gap-[14px]">
            {store.map((e) => (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#444] bg-[#242424] p-4" key={e.id}>
                <div className="text-xl font-semibold [overflow-wrap:anywhere]">{e.name}</div>
                <div className="flex items-center gap-3">
                  <button className="rounded-[10px] bg-white px-[18px] py-3 font-semibold text-[#111] enabled:cursor-pointer disabled:cursor-default disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#aaa]" type="button" onClick={() => handleEdit(e.name, e.id)}>Edit</button>
                  <button className="rounded-[10px] bg-white px-[18px] py-3 font-semibold text-[#111] enabled:cursor-pointer disabled:cursor-default disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#aaa]" type="button" onClick={() => handleDelete(e.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-9">
            <Link className="inline-flex items-center gap-3 rounded-[10px] bg-white px-[18px] py-[10px] font-semibold text-[#111] no-underline hover:bg-[#dedede] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" to="/tasks/react">Back to React</Link>
          </div>
        </div>
      </div>
    </>
  )
}

export default Day8
