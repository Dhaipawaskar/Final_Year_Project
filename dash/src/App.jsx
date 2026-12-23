import { useMemo, useState } from 'react'

const stats = [
  { label: 'Visitors Today', value: '148', change: '+9.2%', up: true },
  { label: 'Active Passes', value: '312', change: '+4.1%', up: true },
  { label: 'Open Alerts', value: '3', change: '-25.0%', up: true },
  { label: 'Doors Online', value: '12/12', change: 'Stable', up: true },
]

const weeklyVisits = [
  { day: 'Mon', value: 42 },
  { day: 'Tue', value: 61 },
  { day: 'Wed', value: 55 },
  { day: 'Thu', value: 78 },
  { day: 'Fri', value: 90 },
  { day: 'Sat', value: 48 },
  { day: 'Sun', value: 35 },
]

const visitors = [
  {
    id: 1,
    name: 'Rahul Sharma',
    email: 'rahul.sharma@example.com',
    pan: 'ABCDE1234F',
    photo: 'https://i.pravatar.cc/80?img=12',
    status: 'Checked In',
  },
  {
    id: 2,
    name: 'Priya Nair',
    email: 'priya.nair@example.com',
    pan: 'BCDEF2345G',
    photo: 'https://i.pravatar.cc/80?img=47',
    status: 'Checked In',
  },
  {
    id: 3,
    name: 'Amit Verma',
    email: 'amit.verma@example.com',
    pan: 'CDEFG3456H',
    photo: 'https://i.pravatar.cc/80?img=33',
    status: 'Checked Out',
  },
  {
    id: 4,
    name: 'Sneha Iyer',
    email: 'sneha.iyer@example.com',
    pan: 'DEFGH4567J',
    photo: 'https://i.pravatar.cc/80?img=25',
    status: 'Expected',
  },
  {
    id: 5,
    name: 'Karan Mehta',
    email: 'karan.mehta@example.com',
    pan: 'EFGHI5678K',
    photo: 'https://i.pravatar.cc/80?img=59',
    status: 'Checked In',
  },
]

const initialStaff = [
  { id: 1, name: 'Neha Kapoor', email: 'neha@securevisit.com', role: 'Security Guard', status: 'Active' },
  { id: 2, name: 'Vikram Singh', email: 'vikram@securevisit.com', role: 'Supervisor', status: 'Active' },
  { id: 3, name: 'Anita Rao', email: 'anita@securevisit.com', role: 'Reception', status: 'Inactive' },
]

const navItems = [
  'Dashboard',
  'Visitor Management',
  'QR Management',
  'Access Logs',
  'Door Monitoring',
  'Crowd Monitoring',
  'Anti-Tailgating',
  'Security Alerts',
  'Staff Management',
]

export default function App() {
  const [page, setPage] = useState('Dashboard')
  const [query, setQuery] = useState('')
  const [staff, setStaff] = useState(initialStaff)

  const filteredVisitors = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return visitors
    return visitors.filter(
      (v) =>
        v.name.toLowerCase().includes(q) ||
        v.email.toLowerCase().includes(q) ||
        v.pan.toLowerCase().includes(q),
    )
  }, [query])

  const maxVisit = Math.max(...weeklyVisits.map((v) => v.value))

  function toggleStatus(id) {
    setStaff((prev) =>
      prev.map((s) =>
        s.id === id
          ? { ...s, status: s.status === 'Active' ? 'Inactive' : 'Active' }
          : s,
      ),
    )
  }

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="brand">SecureVisit</div>
        <nav>
          {navItems.map((item) => (
            <button
              key={item}
              className={page === item ? 'nav-item active' : 'nav-item'}
              onClick={() => setPage(item)}
            >
              {item}
            </button>
          ))}
        </nav>
      </aside>

      <main className="content">
        <header className="topbar">
          <h1>{page}</h1>
          <div className="avatar">S</div>
        </header>

        {page === 'Dashboard' && (
          <>
            <section className="cards">
              {stats.map((s) => (
                <div className="card" key={s.label}>
                  <span className="card-label">{s.label}</span>
                  <span className="card-value">{s.value}</span>
                  <span className={s.up ? 'change up' : 'change down'}>
                    {s.change} this week
                  </span>
                </div>
              ))}
            </section>

            <section className="panel">
              <h2>Visits this week</h2>
              <div className="chart">
                {weeklyVisits.map((v) => (
                  <div className="bar-wrap" key={v.day}>
                    <div
                      className="bar"
                      style={{ height: `${(v.value / maxVisit) * 100}%` }}
                      title={`${v.day}: ${v.value}`}
                    />
                    <span className="bar-label">{v.day}</span>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {page === 'Visitor Management' && (
          <section className="panel">
            <div className="panel-head">
              <h2>Visitors</h2>
              <input
                className="search"
                type="search"
                placeholder="Search by name, email or PAN..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Photo</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>PAN Card</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredVisitors.map((v) => (
                    <tr key={v.id}>
                      <td>
                        <img className="photo" src={v.photo} alt={v.name} />
                      </td>
                      <td>{v.name}</td>
                      <td>{v.email}</td>
                      <td className="mono">{v.pan}</td>
                      <td>
                        <span
                          className={
                            v.status === 'Checked In'
                              ? 'badge active'
                              : v.status === 'Expected'
                                ? 'badge invited'
                                : 'badge inactive'
                          }
                        >
                          {v.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {filteredVisitors.length === 0 && (
                    <tr>
                      <td colSpan={5} className="empty">
                        No visitors found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {page === 'Staff Management' && (
          <section className="panel">
            <h2>Staff</h2>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {staff.map((s) => (
                    <tr key={s.id}>
                      <td>{s.name}</td>
                      <td>{s.email}</td>
                      <td>{s.role}</td>
                      <td>
                        <span className={`badge ${s.status.toLowerCase()}`}>
                          {s.status}
                        </span>
                      </td>
                      <td>
                        <button className="btn" onClick={() => toggleStatus(s.id)}>
                          {s.status === 'Active' ? 'Deactivate' : 'Activate'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {!['Dashboard', 'Visitor Management', 'Staff Management'].includes(page) && (
          <section className="panel">
            <h2>{page}</h2>
            <p className="muted">This section is not available yet.</p>
          </section>
        )}
      </main>
    </div>
  )
}
