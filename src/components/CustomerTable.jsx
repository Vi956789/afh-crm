import { useMemo } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import { format } from 'date-fns'

export default function CustomerTable({ customers, query, onEdit, onDelete }) {
  const filtered = useMemo(() => {
    const q = query.toLowerCase()
    return customers.filter(c =>
      [c.name, c.email, c.phone, c.company, c.status].some(v => (v || '').toLowerCase().includes(q))
    )
  }, [customers, query])

  return (
    <div className="overflow-auto rounded-2xl border bg-white shadow-sm">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-50">
          <tr className="text-left">
            {['Name', 'Email', 'Phone', 'Company', 'Status', 'Added', 'Actions'].map(h => (
              <th key={h} className="px-4 py-3 border-b">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filtered.map(c => (
            <tr key={c.id} className="odd:bg-white even:bg-gray-50">
              <td className="px-4 py-3 border-b">{c.name}</td>
              <td className="px-4 py-3 border-b">{c.email}</td>
              <td className="px-4 py-3 border-b">{c.phone}</td>
              <td className="px-4 py-3 border-b">{c.company}</td>
              <td className="px-4 py-3 border-b">
                <span className="px-2 py-1 rounded-lg border">{c.status}</span>
              </td>
              <td className="px-4 py-3 border-b">{c.createdAt ? format(c.createdAt.toDate(), 'dd MMM, HH:mm') : '-'}</td>
              <td className="px-4 py-3 border-b">
                <div className="flex items-center gap-2">
                  <button onClick={() => onEdit(c)} className="p-2 rounded-lg border" title="Edit">
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button onClick={() => onDelete(c.id)} className="p-2 rounded-lg border" title="Delete">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {filtered.length === 0 && (
            <tr>
              <td colSpan={7} className="px-4 py-6 text-center text-gray-500">No customers found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
