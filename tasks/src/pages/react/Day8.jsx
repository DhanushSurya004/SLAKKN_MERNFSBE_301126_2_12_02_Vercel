import { useRef, useState } from "react"
import { Link } from "react-router-dom"
import "./Day8.css"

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
      <div className="tasks-page category-page">
        <div className="category-panel">
          
          <div className="fruit-form">
            <input
              type="text"
              value={mydata}
              onChange={handleChange}
              placeholder="Enter a fruit"
              aria-label="Fruit name"
            />
            {editID === null ? (
              <button type="button" onClick={handleClick} disabled={!mydata.trim()}>Add</button>
            ) : (
              <button type="button" onClick={handleUpdate} disabled={!mydata.trim()}>Update</button>
            )}
          </div>
          <div className="fruit-list">
            {store.map((e) => (
              <div className="fruit-row" key={e.id}>
                <div className="fruit-name">{e.name}</div>
                <div className="fruit-actions">
                  <button type="button" onClick={() => handleEdit(e.name, e.id)}>Edit</button>
                  <button type="button" onClick={() => handleDelete(e.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
          <div className="day-page-back">
            <Link className="category-link" to="/tasks/react">Back to React</Link>
          </div>
        </div>
      </div>
    </>
  )
}

export default Day8
