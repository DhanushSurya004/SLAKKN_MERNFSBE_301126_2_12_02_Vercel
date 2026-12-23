import { useState } from "react"
import { Link } from "react-router-dom"

const Day9 = () => {
  const [users, setUsers] = useState([])
  const [editId, setEditId] = useState(null)
  const [editedUser, setEditedUser] = useState({ name: "", age: "", email: "" })

  const handleChange = (e) => {
    setEditedUser({ ...editedUser, [e.target.name]: e.target.value })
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
    setEditedUser({ name: "", age: "", email: "" })
  }

  const handleSave = () => {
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
    setUsers((prev) => prev.filter((_, i) => i !== index))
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
    setUsers((prev) => [
      ...prev,
      { ...editedUser, id: Math.max(0, ...prev.map((user) => user.id)) + 1 },
    ])
    setEditedUser({ name: "", age: "", email: "" })
  }

  const renderForm = () => (
    <>
      <form className="grid gap-4" onSubmit={editId === null ? handleSubmit : handleUpdate}>
        <input
          className="w-full rounded-xl bg-white px-4 py-3 text-neutral-950"
          name="name"
          value={editedUser.name}
          onChange={handleChange}
          placeholder="Enter the Name"
          aria-label="User name"
          required
        />
        <input
          className="w-full rounded-xl bg-white px-4 py-3 text-neutral-950"
          type="number"
          name="age"
          value={editedUser.age}
          onChange={handleChange}
          placeholder="Enter the User Age"
          aria-label="User age"
          min="1"
          required
        />
        <input
          className="w-full rounded-xl bg-white px-4 py-3 text-neutral-950"
          type="email"
          name="email"
          value={editedUser.email}
          onChange={handleChange}
          placeholder="Enter the User Email"
          aria-label="User email"
          required
        />
        <div className="flex flex-wrap gap-3">
          <button className="rounded-xl bg-white px-5 py-3 font-semibold text-neutral-950" type="submit">
            {editId === null ? "Add" : "Save"}
          </button>
          {editId !== null && (
            <button className="rounded-xl bg-white px-5 py-3 font-semibold text-neutral-950" type="button" onClick={handleCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </>
  )

  return (
    <>
      <div className="min-h-screen bg-neutral-100 p-5 md:p-10 lg:p-14">
        <div className="mx-auto w-full max-w-6xl rounded-3xl border border-neutral-700 bg-neutral-950 p-5 text-white shadow-xl md:p-10">
          {editId === null && renderForm()}
          <div className="mt-7 grid gap-4">
            {users.length === 0 ? (
              <div>Data Not Found</div>
            ) : users.map((user, index) => (
              <div className="grid gap-2 break-words rounded-xl border border-neutral-700 bg-neutral-800 p-5" key={user.id}>
                {editId === index ? renderForm() : (
                  <>
                    <div className="text-xl font-bold">{user.name}</div>
                    <div>Age {user.age}</div>
                    <div>{user.email}</div>
                    <div className="mt-2 flex flex-wrap gap-3">
                      <button className="rounded-xl bg-white px-5 py-3 font-semibold text-neutral-950" type="button" onClick={() => editDatas(index)}>Edit</button>
                      <button className="rounded-xl bg-white px-5 py-3 font-semibold text-neutral-950" type="button" onClick={() => deleteDatas(index)}>Delete</button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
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

export default Day9
