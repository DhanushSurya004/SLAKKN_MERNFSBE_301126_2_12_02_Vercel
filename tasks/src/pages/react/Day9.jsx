import { useState } from "react"
import { Link } from "react-router-dom"
import "./Day9.css"

const Day9 = () => {
  const [users, setUsers] = useState([])
  const [editId, setEditId] = useState(null)
  const [editedUser, setEditedUser] = useState({})

  const handleChange = (e) => {
    const updateObject = { ...editedUser, [e.target.name]: e.target.value }
    setEditedUser(updateObject)
  }

  const handleEdit = (index) => {
    setEditId(index)
    setEditedUser({ ...users[index] })
  }

  const editDatas = (index) => { 
    handleEdit(index)
  }

  const handleCancel = () => {
    setEditId(null)
    setEditedUser({})
  }

  const handleSave = () => {
    if (editId === null || !editedUser.name?.trim() || !editedUser.email?.trim()) return

    const copy = [...users]
    copy[editId] = { ...editedUser }
    setUsers(copy)
    handleCancel()
  }

  const handleUpdate = (e) => {
    e.preventDefault()
    handleSave()
  }

  const handleDelete = (index) => {
    setUsers((p) => p.filter((_, i) => i !== index))
    if (editId === index) {
      handleCancel()
    } else if (editId !== null && index < editId) {
      setEditId(editId - 1)
    }
  }

  const deleteDatas = (index) => {
    handleDelete(index)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!editedUser.name?.trim() || !editedUser.email?.trim()) return

    setUsers((p) => [
      ...p,
      { ...editedUser, id: Math.max(0, ...p.map((user) => user.id)) + 1 },
    ])
    setEditedUser({})
  }

  const renderForm = () => (
    <form className="user-form" onSubmit={editId === null ? handleSubmit : handleUpdate}>
      <input
        name="name"
        value={editedUser.name ?? ""}
        onChange={handleChange}
        placeholder="Enter the Name"
        aria-label="User name"
        required
      />
      <input
        type="number"
        name="age"
        value={editedUser.age ?? ""}
        onChange={handleChange}
        placeholder="Enter the User Age"
        aria-label="User age"
        min="1"
        required
      />
      <input
        type="email"
        name="email"
        value={editedUser.email ?? ""}
        onChange={handleChange}
        placeholder="Enter the User Email"
        aria-label="User email"
        required
      />
      <div className="user-actions">
        <button type="submit">{editId === null ? "Add" : "Save"}</button>
        {editId !== null && <button type="button" onClick={handleCancel}>Cancel</button>}
      </div>
    </form>
  )

  return (
    <>
      <div className="tasks-page category-page">
        <div className="category-panel">
          {editId === null && renderForm()}
          <div className="user-list">
            {users.length === 0 ? (
              <div>Data Not Found</div>
            ) : users.map((user, index) => (
              <div className="user-card" key={user.id}>
                {editId === index ? renderForm() : (
                  <>
                    <div className="user-name">{user.name}</div>
                    <div>Age {user.age}</div>
                    <div>{user.email}</div>
                    <div className="user-actions">
                      <button type="button" onClick={() => editDatas(index)}>Edit</button>
                      <button type="button" onClick={() => deleteDatas(index)}>Delete</button>
                    </div>
                  </>
                )}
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

export default Day9
