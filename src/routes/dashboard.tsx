import { createFileRoute, Link } from '@tanstack/react-router'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'

export const Route = createFileRoute('/dashboard')({
  component: DashboardPage,
})

function DashboardPage() {
  // Demo data for UI showcase
  const student = {
    name: 'Kavitha Rajendran',
    college: 'Anna University, Chennai',
    course: 'B.E Computer Science',
    year: '2nd Year',
    category: 'BC',
    otrId: 'OTR-TN-2024-XXXXXXX',
    otrStatus: 'Active',
    mobile: '+91 98765 XXXXX',
  }

  const applications = [
    {
      id: 1,
      name: 'APJ Abdul Kalam Scholarship',
      amount: '₹10,000',
      appliedOn: '15 Nov 2024',
      status: 'Under Review',
      statusColor: 'bg-yellow-100 text-yellow-800',
      icon: '🚀',
      progress: 60,
    },
    {
      id: 2,
      name: 'National Merit Scholarship',
      amount: '₹12,000',
      appliedOn: '10 Nov 2024',
      status: 'Documents Verified',
      statusColor: 'bg-blue-100 text-blue-800',
      icon: '🏆',
      progress: 75,
    },
    {
      id: 3,
      name: 'TN EWS Higher Education Scholarship',
      amount: '₹8,000',
      appliedOn: '02 Nov 2024',
      status: 'Approved',
      statusColor: 'bg-green-100 text-green-800',
      icon: '💼',
      progress: 100,
    },
  ]

  const notifications = [
    { message: 'Your APJ Abdul Kalam Scholarship application is being reviewed by the district authority.', time: '2 hours ago', type: 'info' },
    { message: 'Documents for National Merit Scholarship have been verified successfully.', time: '1 day ago', type: 'success' },
    { message: 'TN EWS Scholarship of ₹8,000 approved and will be credited within 5 working days.', time: '3 days ago', type: 'success' },
    { message: 'Deadline Reminder: Post Matric SC/ST Scholarship closes on Jan 31, 2025.', time: '5 days ago', type: 'warning' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Demo banner */}
      <div className="bg-amber-50 border-b border-amber-200 px-4 py-2.5">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-sm text-amber-800">
          <span>👁️</span>
          <span><strong>Demo Dashboard</strong> — This is a preview with sample data. In production, this would show your real scholarship data after login.</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">My Scholarship Dashboard</h1>
          <p className="text-gray-500 text-sm mt-1">Track your OTR status and scholarship applications</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left: Profile + OTR status */}
          <div className="lg:col-span-1 space-y-5">
            {/* Profile card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full gradient-cta flex items-center justify-center font-bold text-white">
                  KR
                </div>
                <div>
                  <div className="font-bold text-gray-900">{student.name}</div>
                  <div className="text-xs text-gray-500">{student.category} Category</div>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">College</span>
                  <span className="text-gray-800 font-medium text-right">{student.college}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Course</span>
                  <span className="text-gray-800 font-medium">{student.course}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Year</span>
                  <span className="text-gray-800 font-medium">{student.year}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Mobile</span>
                  <span className="text-gray-800 font-medium">{student.mobile}</span>
                </div>
              </div>
            </div>

            {/* OTR Status */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span>🪪</span> OTR Status
              </h3>
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-green-700 font-semibold">Status</span>
                  <span className="text-xs px-2 py-0.5 bg-green-200 text-green-800 rounded-full font-bold">✓ {student.otrStatus}</span>
                </div>
                <div className="font-mono text-sm text-gray-600 break-all">{student.otrId}</div>
              </div>
              <div className="text-xs text-gray-500 space-y-1">
                <div className="flex items-center gap-2"><span className="text-green-500">✓</span> Registration fee paid</div>
                <div className="flex items-center gap-2"><span className="text-green-500">✓</span> Face authentication done</div>
                <div className="flex items-center gap-2"><span className="text-green-500">✓</span> Aadhaar verified</div>
                <div className="flex items-center gap-2"><span className="text-green-500">✓</span> OTR ID activated</div>
              </div>
            </div>

            {/* Quick actions */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
              <h3 className="font-bold text-gray-900 mb-3">Quick Actions</h3>
              <div className="space-y-2">
                <Link to="/scholarships" className="block w-full text-center py-2.5 bg-green-700 text-white text-sm font-semibold rounded-xl hover:bg-green-800 transition-colors">
                  Apply for Scholarship
                </Link>
                <Link to="/otr" className="block w-full text-center py-2.5 border border-gray-200 text-gray-700 text-sm font-medium rounded-xl hover:bg-gray-50 transition-colors">
                  Download OTR Certificate
                </Link>
                <Link to="/contact" className="block w-full text-center py-2.5 border border-gray-200 text-gray-700 text-sm font-medium rounded-xl hover:bg-gray-50 transition-colors">
                  Contact Support
                </Link>
              </div>
            </div>
          </div>

          {/* Right: Applications + Notifications */}
          <div className="lg:col-span-2 space-y-5">
            {/* Summary stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: 'Applied', value: '3', icon: '📝', color: 'bg-blue-50 border-blue-200' },
                { label: 'Approved', value: '1', icon: '✅', color: 'bg-green-50 border-green-200' },
                { label: 'Amount', value: '₹8K', icon: '💰', color: 'bg-purple-50 border-purple-200' },
              ].map(s => (
                <div key={s.label} className={`bg-white rounded-2xl shadow-sm border p-4 text-center ${s.color}`}>
                  <div className="text-2xl mb-1">{s.icon}</div>
                  <div className="text-xl font-bold text-gray-900">{s.value}</div>
                  <div className="text-xs text-gray-500">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Applications */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
              <h3 className="font-bold text-gray-900 mb-4">My Applications</h3>
              <div className="space-y-4">
                {applications.map(app => (
                  <div key={app.id} className="border border-gray-100 rounded-xl p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-start gap-3">
                        <span className="text-2xl">{app.icon}</span>
                        <div>
                          <div className="font-semibold text-gray-900 text-sm">{app.name}</div>
                          <div className="text-xs text-gray-500 mt-0.5">Applied on {app.appliedOn}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-green-700 text-sm">{app.amount}</div>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${app.statusColor}`}>
                          {app.status}
                        </span>
                      </div>
                    </div>

                    {/* Progress bar */}
                    <div>
                      <div className="flex justify-between text-xs text-gray-500 mb-1">
                        <span>Application Progress</span>
                        <span>{app.progress}%</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${app.progress === 100 ? 'bg-green-500' : 'bg-blue-500'}`}
                          style={{ width: `${app.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                to="/scholarships"
                className="block mt-4 text-center text-sm text-green-700 font-semibold hover:underline"
              >
                + Apply for More Scholarships
              </Link>
            </div>

            {/* Notifications */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
              <h3 className="font-bold text-gray-900 mb-4">Notifications</h3>
              <div className="space-y-3">
                {notifications.map((n, i) => (
                  <div
                    key={i}
                    className={`flex items-start gap-3 p-3 rounded-xl text-sm ${
                      n.type === 'success' ? 'bg-green-50' :
                      n.type === 'warning' ? 'bg-amber-50' : 'bg-blue-50'
                    }`}
                  >
                    <span className="flex-shrink-0 mt-0.5">
                      {n.type === 'success' ? '✅' : n.type === 'warning' ? '⚠️' : 'ℹ️'}
                    </span>
                    <div className="flex-1">
                      <p className={`leading-relaxed ${
                        n.type === 'success' ? 'text-green-800' :
                        n.type === 'warning' ? 'text-amber-800' : 'text-blue-800'
                      }`}>
                        {n.message}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">{n.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
