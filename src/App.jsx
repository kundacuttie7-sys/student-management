import { useMemo, useState } from 'react'

function App() {
  const [students, setStudents] = useState([])
  const [form, setForm] = useState({ name: '', age: '', studentClass: '' })
  const [editingId, setEditingId] = useState(null)
  const [message, setMessage] = useState('')

  const hasStudents = students.length > 0

  const summaryText = useMemo(() => {
    if (!hasStudents) {
      return 'No students added yet. Use the form to add new student records.'
    }
    return `Showing ${students.length} student${students.length === 1 ? '' : 's'}.`
  }, [hasStudents, students.length])

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const resetForm = () => {
    setForm({ name: '', age: '', studentClass: '' })
    setEditingId(null)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmedName = form.name.trim()
    const trimmedClass = form.studentClass.trim()
    const ageValue = Number(form.age)

    if (!trimmedName || !form.age || !trimmedClass || Number.isNaN(ageValue) || ageValue <= 0) {
      setMessage('Please provide a valid name, age, and class.')
      return
    }

    if (editingId !== null) {
      setStudents((current) =>
        current.map((student) =>
          student.id === editingId
            ? { ...student, name: trimmedName, age: ageValue, studentClass: trimmedClass }
            : student,
        ),
      )
      setMessage('Student details updated successfully.')
    } else {
      setStudents((current) => [
        ...current,
        {
          id: Date.now(),
          name: trimmedName,
          age: ageValue,
          studentClass: trimmedClass,
        },
      ])
      setMessage('Student added successfully.')
    }

    resetForm()
  }

  const handleEdit = (student) => {
    setForm({ name: student.name, age: String(student.age), studentClass: student.studentClass })
    setEditingId(student.id)
    setMessage('Editing student record. Submit to save changes.')
  }

  const handleDelete = (id) => {
    setStudents((current) => current.filter((student) => student.id !== id))
    if (editingId === id) {
      resetForm()
    }
    setMessage('Student removed successfully.')
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 px-4 py-8 sm:px-6 lg:px-10">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-slate-950/80 p-8 shadow-[0_40px_120px_-50px_rgba(15,23,42,0.9)] backdrop-blur-xl">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(circle_at_top_left,_rgba(139,92,246,0.18),_transparent_35%),radial-gradient(circle_at_top_right,_rgba(59,130,246,0.14),_transparent_30%)]" />
        <div className="relative">
          <header className="mb-10 rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/40 backdrop-blur-xl">
            <p className="inline-flex items-center gap-2 rounded-full bg-violet-500/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.32em] text-violet-200 shadow-sm shadow-violet-500/10">
              Student Management
            </p>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Manage School Student Records
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300 sm:text-lg">
              Add a student with name, age, and class. Edit or delete records instantly in a polished Tailwind interface designed for clarity and ease of use.
            </p>
          </header>

          <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr]">
            <section className="rounded-[1.75rem] border border-slate-800/90 bg-slate-900/90 p-8 shadow-xl shadow-slate-950/30 transition duration-500 hover:-translate-y-1 hover:bg-slate-900/95">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="text-2xl font-semibold text-white">Add a New Student</h2>
                  <p className="mt-2 text-sm text-slate-400">Fill out the form and submit to add a new student record quickly.</p>
                </div>
                <span className="self-start rounded-full bg-gradient-to-r from-violet-500/15 to-sky-500/15 px-4 py-2 text-sm font-semibold text-slate-200 ring-1 ring-white/10">
                  {editingId !== null ? 'Editing mode' : 'Create mode'}
                </span>
              </div>

              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="space-y-3 text-sm text-slate-300">
                    <span className="block font-medium text-slate-100">Student Name</span>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="e.g. Maya Patel"
                      className="w-full rounded-3xl border border-slate-700/90 bg-slate-950/80 px-4 py-3 text-slate-100 placeholder:text-slate-500 outline-none transition duration-200 focus:border-violet-400 focus:ring-2 focus:ring-violet-500/20"
                    />
                  </label>

                  <label className="space-y-3 text-sm text-slate-300">
                    <span className="block font-medium text-slate-100">Age</span>
                    <input
                      name="age"
                      value={form.age}
                      onChange={handleChange}
                      type="number"
                      min="1"
                      placeholder="e.g. 14"
                      className="w-full rounded-3xl border border-slate-700/90 bg-slate-950/80 px-4 py-3 text-slate-100 placeholder:text-slate-500 outline-none transition duration-200 focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
                    />
                  </label>
                </div>

                <label className="space-y-3 text-sm text-slate-300">
                  <span className="block font-medium text-slate-100">Class</span>
                  <input
                    name="studentClass"
                    value={form.studentClass}
                    onChange={handleChange}
                    placeholder="e.g. 9B"
                    className="w-full rounded-3xl border border-slate-700/90 bg-slate-950/80 px-4 py-3 text-slate-100 placeholder:text-slate-500 outline-none transition duration-200 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/20"
                  />
                </label>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-violet-500 to-sky-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition duration-200 hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-violet-400/50"
                  >
                    {editingId !== null ? 'Save Changes' : 'Add Student'}
                  </button>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="inline-flex items-center justify-center rounded-full border border-slate-700/90 bg-slate-800 px-6 py-3 text-sm font-semibold text-slate-200 transition duration-200 hover:border-white/20 hover:text-white"
                  >
                    Clear Form
                  </button>
                </div>

                {message && (
                  <div className="rounded-3xl border border-violet-500/20 bg-violet-500/10 px-4 py-3 text-sm text-violet-100 shadow-sm shadow-violet-500/10">
                    {message}
                  </div>
                )}
              </form>
            </section>

            <section className="rounded-[1.75rem] border border-slate-800/90 bg-slate-900/90 p-8 shadow-xl shadow-slate-950/30">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="text-2xl font-semibold text-white">Student Records</h2>
                  <p className="mt-2 text-sm text-slate-400">Review student details in a responsive list with edit and delete controls.</p>
                </div>
                <span className="self-start rounded-full bg-gradient-to-r from-sky-500/15 to-emerald-500/15 px-4 py-2 text-sm font-semibold text-slate-200 ring-1 ring-white/10">
                  {summaryText}
                </span>
              </div>

              <div className="mt-6 space-y-4">
                <div className="hidden lg:block">
                  <div className="overflow-hidden rounded-[1.5rem] border border-slate-800 bg-slate-950/95">
                    <table className="min-w-full border-separate border-spacing-0 text-left text-sm text-slate-300">
                      <thead className="bg-slate-900/95 text-slate-400">
                        <tr>
                          <th className="px-5 py-4 font-medium">Name</th>
                          <th className="px-5 py-4 font-medium">Age</th>
                          <th className="px-5 py-4 font-medium">Class</th>
                          <th className="px-5 py-4 font-medium">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {students.map((student) => (
                          <tr key={student.id} className="border-t border-slate-800/90 transition duration-200 hover:bg-slate-900/80">
                            <td className="px-5 py-4 font-medium text-slate-100">{student.name}</td>
                            <td className="px-5 py-4">{student.age}</td>
                            <td className="px-5 py-4">{student.studentClass}</td>
                            <td className="px-5 py-4 space-x-2">
                              <button
                                type="button"
                                onClick={() => handleEdit(student)}
                                className="rounded-full bg-violet-500 px-4 py-2 text-sm font-semibold text-white transition duration-200 hover:bg-violet-400 hover:shadow-lg hover:shadow-violet-500/20"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDelete(student.id)}
                                className="rounded-full bg-slate-700 px-4 py-2 text-sm font-semibold text-slate-100 transition duration-200 hover:bg-red-500 hover:shadow-lg hover:shadow-red-500/20"
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                        {!hasStudents && (
                          <tr>
                            <td colSpan="4" className="px-5 py-8 text-center text-slate-500">
                              No student records found.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="lg:hidden grid gap-4">
                  {students.length > 0 ? (
                    students.map((student) => (
                      <div key={student.id} className="rounded-[1.6rem] border border-slate-800/90 bg-slate-950/90 p-5 shadow-2xl shadow-slate-950/20 transition duration-200 hover:-translate-y-1 hover:bg-slate-900/90">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <p className="text-sm uppercase tracking-[0.24em] text-sky-300">{student.studentClass}</p>
                            <h3 className="mt-2 text-xl font-semibold text-white">{student.name}</h3>
                          </div>
                          <span className="rounded-full bg-slate-800 px-3 py-1 text-sm text-slate-300">Age {student.age}</span>
                        </div>
                        <div className="mt-5 flex flex-wrap gap-3">
                          <button
                            type="button"
                            onClick={() => handleEdit(student)}
                            className="rounded-full bg-violet-500 px-4 py-2 text-sm font-semibold text-white transition duration-200 hover:bg-violet-400 hover:shadow-lg hover:shadow-violet-500/20"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(student.id)}
                            className="rounded-full bg-red-500 px-4 py-2 text-sm font-semibold text-white transition duration-200 hover:bg-red-400 hover:shadow-lg hover:shadow-red-500/20"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="rounded-[1.6rem] border border-dashed border-slate-700/70 bg-slate-950/80 p-8 text-center text-slate-500">
                      No student cards to display yet.
                    </div>
                  )}
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
