import { useState } from "react"
import { Link } from "react-router-dom"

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
    <form className="grid gap-4" onSubmit={editId === null ? handleSubmit : handleUpdate}>
      <input
        className="w-full rounded-[10px] bg-white px-4 py-3 text-[#111] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#aaa]"
        name="name"
        value={editedUser.name ?? ""}
        onChange={handleChange}
        placeholder="Enter the Name"
        aria-label="User name"
        required
      />
      <input
        className="w-full rounded-[10px] bg-white px-4 py-3 text-[#111] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#aaa]"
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
        className="w-full rounded-[10px] bg-white px-4 py-3 text-[#111] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#aaa]"
        type="email"
        name="email"
        value={editedUser.email ?? ""}
        onChange={handleChange}
        placeholder="Enter the User Email"
        aria-label="User email"
        required
      />
      <div className="mt-2 flex flex-wrap gap-3">
        <button className="rounded-[10px] bg-white px-[18px] py-3 font-semibold text-[#111] enabled:cursor-pointer disabled:cursor-default disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#aaa]" type="submit">{editId === null ? "Add" : "Save"}</button>
        {editId !== null && <button className="rounded-[10px] bg-white px-[18px] py-3 font-semibold text-[#111] enabled:cursor-pointer disabled:cursor-default disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#aaa]" type="button" onClick={handleCancel}>Cancel</button>}
      </div>
    </form>
  )

  return (
    <>
      <div className="min-h-[calc(100vh-90px)] bg-[#f4f4f4] p-[clamp(20px,4vw,56px)]">
        <div className="mx-auto w-full max-w-[1100px] rounded-3xl border border-[#333] bg-[#111] p-[clamp(20px,4vw,48px)] text-white shadow-[0_12px_30px_#0002]">
          {editId === null && renderForm()}
          <div className="mt-7 grid gap-4">
            {users.length === 0 ? (
              <div>Data Not Found</div>
            ) : users.map((user, index) => (
              <div className="grid gap-2 rounded-[14px] border border-[#444] bg-[#242424] p-5 [overflow-wrap:anywhere]" key={user.id}>
                {editId === index ? renderForm() : (
                  <>
                    <div className="text-[1.4rem] font-bold">{user.name}</div>
                    <div>Age {user.age}</div>
                    <div>{user.email}</div>
                    <div className="mt-2 flex flex-wrap gap-3">
                      <button className="rounded-[10px] bg-white px-[18px] py-3 font-semibold text-[#111] enabled:cursor-pointer disabled:cursor-default disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#aaa]" type="button" onClick={() => editDatas(index)}>Edit</button>
                      <button className="rounded-[10px] bg-white px-[18px] py-3 font-semibold text-[#111] enabled:cursor-pointer disabled:cursor-default disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#aaa]" type="button" onClick={() => deleteDatas(index)}>Delete</button>
                    </div>
                  </>
                )}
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

export default Day9
