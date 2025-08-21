import { Users, PlusCircle, CheckCircle2 } from 'lucide-react'

export default function DashboardCards({ total, converted, newThisWeek }) {
  const cards = [
    { title: 'Total Customers', value: total, icon: Users },
    { title: 'Converted', value: converted, icon: CheckCircle2 },
    { title: 'Added This Week', value: newThisWeek, icon: PlusCircle },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      {cards.map(({ title, value, icon: Icon }) => (
        <div key={title} className="rounded-2xl shadow-sm bg-white p-5 border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">{title}</p>
              <p className="text-3xl font-semibold mt-1">{value}</p>
            </div>
            <div className="p-3 rounded-xl bg-gray-100">
              <Icon className="w-6 h-6" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
