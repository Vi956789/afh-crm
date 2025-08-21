import { useState, useEffect } from 'react'

const empty = {
  name: '',
  email: '',
  phone: '',
  company: '',
  status: 'Interested',
  notes: '',
}

export default function CustomerForm({ onSubmit, editing }) {
  const [form, setForm] = useState(empty)

  useEffect(() => {
    if (editing) setForm(editing)
    else setForm(empty)
  }, [editing])

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    onSubmit(form)
    setForm(empty)
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-5 border shadow-sm">
      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Name">
          <input name="name" value={form.name} onChange={handleChange} required className="input" placeholder="Jane Doe" />
        </Field>
        <Field label="Email">
          <input name="email" type="email" value={form.email} onChange={handleChange} required className="input" placeholder="jane@example.com" />
        </Field>
        <Field label="Phone">
          <input name="phone" value={form.phone} onChange={handleChange} className="input" placeholder="+91 98765 43210" />
        </Field>
        <Field label="Company">
          <input name="company" value={form.company} onChange={handleChange} className="input" placeholder="Acme Corp" />
        </Field>
        <Field label="Status">
          <select name="status" value={form.status} onChange={handleChange} className="input">
            <option>Interested</option>
            <option>Contacted</option>
            <option>Qualified</option>
            <option>Converted</option>
            <option>Lost</option>
          </select>
        </Field>
        <Field label="Notes" full>
          <textarea name="notes" value={form.notes} onChange={handleChange} rows={3} className="input" placeholder="Call scheduled tomorrow..." />
        </Field>
      </div>

      <div className="flex gap-3 mt-4">
        <button type="submit" className="px-4 py-2 rounded-xl bg-black text-white">
          {editing ? 'Update Customer' : 'Add Customer'}
        </button>
        {editing && (
          <button type="button" onClick={() => setForm(empty)} className="px-4 py-2 rounded-xl border">
            Cancel
          </button>
        )}
      </div>

      <style>{`
        .input { @apply w-full border rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-300; }
      `}</style>
    </form>
  )
}

function Field({ label, children, full }) {
  return (
    <label className={"flex flex-col gap-1 " + (full ? "md:col-span-2" : "")}>
      <span className="text-sm text-gray-600">{label}</span>
      {children}
    </label>
  )
}
