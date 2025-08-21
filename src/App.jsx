import { useEffect, useMemo, useState } from 'react'
import DashboardCards from './components/DashboardCards'
import CustomerForm from './components/CustomerForm'
import CustomerTable from './components/CustomerTable'
import { db } from './lib/firebase'
import {
  addDoc, collection, serverTimestamp, onSnapshot,
  orderBy, query, updateDoc, doc, deleteDoc
} from 'firebase/firestore'
import { startOfWeek, isAfter } from 'date-fns'
import { Search } from 'lucide-react'

export default function App() {
  const [customers, setCustomers] = useState([])
  const [queryText, setQueryText] = useState('')
  const [editing, setEditing] = useState(null)

  useEffect(() => {
    const q = query(collection(db, 'customers'), orderBy('createdAt', 'desc'))
    const unsub = onSnapshot(q, (snap) => {
      setCustomers(snap.docs.map(d => ({ id: d.id, ...d.data() })))
    })
    return () => unsub()
  }, [])

  const stats = useMemo(() => {
    const total = customers.length
    const converted = customers.filter(c => c.status === 'Converted').length
    const weekStart = startOfWeek(new Date(), { weekStartsOn: 1 })
    const newThisWeek = customers.filter(c => c.createdAt && isAfter(c.createdAt.toDate(), weekStart)).length
    return { total, converted, newThisWeek }
  }, [customers])

  async function handleSubmit(form) {
    if (editing) {
      await updateDoc(doc(db, 'customers', editing.id), {
        ...form,
        updatedAt: serverTimestamp(),
      })
      setEditing(null)
    } else {
      await addDoc(collection(db, 'customers'), {
        ...form,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })
    }
  }

  async function handleDelete(id) {
    if (confirm('Delete this customer?')) {
      await deleteDoc(doc(db, 'customers', id))
    }
  }

  return (
    <div className="container mx-auto p-4 md:p-6">
      <header className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold">Aspire For Her — CRM</h1>
        <p className="text-gray-500">Minimal CRM to manage leads, customers and notes.</p>
      </header>

      <DashboardCards {...stats} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2">
            <div className="relative w-full">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                value={queryText}
                onChange={(e) => setQueryText(e.target.value)}
                placeholder="Search by name, email, phone, company or status"
                className="w-full pl-9 pr-3 py-2 rounded-xl border bg-white"
              />
            </div>
          </div>

          <CustomerTable
            customers={customers}
            query={queryText}
            onEdit={setEditing}
            onDelete={handleDelete}
          />
        </div>

        <div className="lg:col-span-1">
          <CustomerForm onSubmit={handleSubmit} editing={editing} />
        </div>
      </div>

      <footer className="text-xs text-gray-500 mt-8">
        Built fast with React, Firebase & Tailwind. Deployed on Vercel.
      </footer>
    </div>
  )
}
