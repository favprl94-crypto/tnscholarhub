import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'

export const Route = createFileRoute('/scholarships')({
  component: ScholarshipsPage,
})

const scholarships = [
  {
    id: 1,
    name: 'National Merit Scholarship',
    org: 'Ministry of Education, Govt. of India',
    amount: 12000,
    category: ['OC', 'BC', 'MBC'],
    course: ['Engineering', 'Medical', 'Arts & Science'],
    income: 150000,
    deadline: '2025-01-31',
    icon: '🏆',
    color: 'border-l-yellow-400',
    eligibility: ['Scored 60% or above in Class 10 or 12', 'Pursuing full-time higher education', 'Annual family income below ₹1,50,000'],
    documents: ['Class 10/12 Marksheet', 'Income Certificate', 'Caste Certificate', 'Aadhaar Card', 'Bank Passbook', 'OTR ID'],
    description: 'Merit-based scholarship for students from economically weaker sections who have demonstrated academic excellence in board examinations.',
    level: 'Central',
  },
  {
    id: 2,
    name: 'APJ Abdul Kalam Scholarship',
    org: 'BC Welfare Dept., Govt. of Tamil Nadu',
    amount: 10000,
    category: ['BC', 'MBC'],
    course: ['Engineering', 'Polytechnic', 'Arts & Science'],
    income: 200000,
    deadline: '2025-02-15',
    icon: '🚀',
    color: 'border-l-blue-400',
    eligibility: ['BC or MBC community student', 'Pursuing higher education in Tamil Nadu', 'Annual family income below ₹2,00,000', 'Minimum 55% in qualifying examination'],
    documents: ['Community Certificate', 'Income Certificate', 'Marksheet', 'Bonafide Certificate', 'OTR ID', 'Bank Account Details'],
    description: 'Named after former President Dr. APJ Abdul Kalam, this scholarship supports BC/MBC students in pursuing higher education in Tamil Nadu.',
    level: 'State',
  },
  {
    id: 3,
    name: 'Post Matric Scholarship for SC/ST',
    org: 'Ministry of Social Justice & Empowerment',
    amount: 15000,
    category: ['SC', 'ST'],
    course: ['Engineering', 'Medical', 'Arts & Science', 'Polytechnic', 'ITI'],
    income: 250000,
    deadline: '2025-01-31',
    icon: '🌟',
    color: 'border-l-green-400',
    eligibility: ['Belonging to SC or ST community', 'Post-matriculation course student', 'Annual family income below ₹2,50,000', 'Not already availing any other government scholarship'],
    documents: ['SC/ST Certificate', 'Income Certificate', 'Aadhaar Card', 'Previous Year Marksheet', 'Current Course Admission Proof', 'OTR ID'],
    description: 'Central government scholarship for SC and ST students pursuing post-matriculation studies including maintenance allowance and tuition fee reimbursement.',
    level: 'Central',
  },
  {
    id: 4,
    name: 'Central Assistance for Medical Education',
    org: 'Ministry of Health & Family Welfare',
    amount: 25000,
    category: ['SC', 'ST', 'OC', 'BC', 'MBC'],
    course: ['Medical'],
    income: 350000,
    deadline: '2025-02-28',
    icon: '🏥',
    color: 'border-l-red-400',
    eligibility: ['Pursuing MBBS, BDS, BAMS, BUMS, or equivalent', 'Admitted to MCI/DCI recognized college', 'Annual family income below ₹3,50,000'],
    documents: ['Medical Council Registration', 'Admission Letter', 'Income Certificate', 'Caste Certificate', 'Marksheets', 'OTR ID'],
    description: 'Financial assistance for students pursuing medical and paramedical courses who are economically disadvantaged, covering tuition fees and maintenance allowance.',
    level: 'Central',
  },
  {
    id: 5,
    name: 'TN Dr. Ambedkar Law Scholarship',
    org: 'Adi Dravidar Welfare Dept., TN',
    amount: 20000,
    category: ['SC', 'ST'],
    course: ['Arts & Science'],
    income: 200000,
    deadline: '2025-02-20',
    icon: '⚖️',
    color: 'border-l-purple-400',
    eligibility: ['SC/ST student studying in Tamil Nadu', 'Pursuing graduation or post-graduation', 'Annual family income below ₹2,00,000', 'First generation graduate preferred'],
    documents: ['SC/ST Certificate', 'Income Certificate', 'Aadhaar', 'College ID Card', 'Marksheet', 'OTR ID'],
    description: 'Celebrates the legacy of Dr. B.R. Ambedkar by supporting SC/ST students pursuing higher education across Tamil Nadu universities.',
    level: 'State',
  },
  {
    id: 6,
    name: 'OBC Pre-Matric Scholarship',
    org: 'Ministry of Social Justice & Empowerment',
    amount: 5500,
    category: ['BC', 'MBC'],
    course: ['Arts & Science'],
    income: 100000,
    deadline: '2025-03-15',
    icon: '📚',
    color: 'border-l-teal-400',
    eligibility: ['Studying in Class 9 or 10', 'Belonging to OBC/BC/MBC community', 'Annual family income below ₹1,00,000', 'Attendance above 75%'],
    documents: ['OBC/BC/MBC Certificate', 'Income Certificate', 'School Bonafide', 'Marksheet of Previous Class', 'Bank Passbook', 'OTR ID'],
    description: 'Pre-matriculation scholarship for OBC/BC/MBC students in Classes 9 and 10 to reduce dropout rates and encourage school completion.',
    level: 'Central',
  },
  {
    id: 7,
    name: 'Minority Pre-Matric Scholarship',
    org: 'Ministry of Minority Affairs',
    amount: 10000,
    category: ['OC'],
    course: ['Arts & Science', 'Polytechnic'],
    income: 100000,
    deadline: '2025-01-15',
    icon: '🕌',
    color: 'border-l-indigo-400',
    eligibility: ['Belongs to notified minority community (Muslim, Christian, Sikh, Buddhist, Jain, Parsi)', 'Class 1 to 10 student', 'Annual income below ₹1,00,000', '50% marks in previous class'],
    documents: ['Minority Community Certificate', 'Income Certificate', 'Previous Class Marksheet', 'School Bonafide', 'Aadhaar', 'OTR ID'],
    description: 'Supports students from minority communities (Muslim, Christian, Sikh, Buddhist, Jain, Parsi) in continuing their pre-matriculation education.',
    level: 'Central',
  },
  {
    id: 8,
    name: 'TN EWS Higher Education Scholarship',
    org: 'Higher Education Dept., Govt. of Tamil Nadu',
    amount: 8000,
    category: ['OC'],
    course: ['Engineering', 'Arts & Science', 'Medical'],
    income: 500000,
    deadline: '2025-03-01',
    icon: '💼',
    color: 'border-l-pink-400',
    eligibility: ['Open Category (OC) student', 'Economically Weaker Section (EWS)', 'Annual family income below ₹5,00,000', 'Pursuing higher education in Tamil Nadu', '60% marks in qualifying exam'],
    documents: ['EWS Certificate', 'Income Certificate', 'Qualifying Exam Marksheet', 'College Admission Proof', 'Aadhaar', 'OTR ID'],
    description: 'Tamil Nadu state scholarship for Open Category (OC) students from economically weaker sections to ensure no student misses higher education due to financial constraints.',
    level: 'State',
  },
]

function ScholarshipsPage() {
  const [filterCategory, setFilterCategory] = useState('All')
  const [filterCourse, setFilterCourse] = useState('All')
  const [filterLevel, setFilterLevel] = useState('All')
  const [expandedId, setExpandedId] = useState<number | null>(null)

  const categories = ['All', 'OC', 'BC', 'MBC', 'SC', 'ST']
  const courses = ['All', 'Engineering', 'Medical', 'Arts & Science', 'Polytechnic', 'ITI']
  const levels = ['All', 'Central', 'State']

  const filtered = scholarships.filter(s => {
    const catMatch = filterCategory === 'All' || s.category.includes(filterCategory)
    const courseMatch = filterCourse === 'All' || s.course.includes(filterCourse)
    const levelMatch = filterLevel === 'All' || s.level === filterLevel
    return catMatch && courseMatch && levelMatch
  })

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="gradient-hero text-white py-14 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">All Tamil Nadu Scholarships</h1>
          <p className="text-blue-100 mb-2">Browse, filter, and apply for 20+ government scholarship schemes</p>
          <p className="text-sm text-green-300">Showing {filtered.length} scholarships based on your filters</p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-6 px-4 bg-gray-50 border-b border-gray-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center gap-2">
              <label className="text-sm font-semibold text-gray-700">Category:</label>
              <div className="flex flex-wrap gap-1.5">
                {categories.map(c => (
                  <button
                    key={c}
                    onClick={() => setFilterCategory(c)}
                    className={`px-3 py-1 text-xs font-semibold rounded-full transition-colors ${
                      filterCategory === c
                        ? 'bg-green-700 text-white'
                        : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <label className="text-sm font-semibold text-gray-700">Course:</label>
              <select
                value={filterCourse}
                onChange={e => setFilterCourse(e.target.value)}
                className="border border-gray-200 rounded-lg px-3 py-1 text-xs text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                {courses.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <label className="text-sm font-semibold text-gray-700">Level:</label>
              <div className="flex gap-1.5">
                {levels.map(l => (
                  <button
                    key={l}
                    onClick={() => setFilterLevel(l)}
                    className={`px-3 py-1 text-xs font-semibold rounded-full transition-colors ${
                      filterLevel === l
                        ? 'bg-blue-700 text-white'
                        : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scholarship list */}
      <section className="py-10 px-4">
        <div className="max-w-5xl mx-auto space-y-4">
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-gray-500">
              <div className="text-5xl mb-4">😔</div>
              <p className="text-lg font-semibold">No scholarships found for the selected filters.</p>
              <button
                onClick={() => { setFilterCategory('All'); setFilterCourse('All'); setFilterLevel('All') }}
                className="mt-4 px-5 py-2 bg-green-700 text-white text-sm font-semibold rounded-xl hover:bg-green-800 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          ) : filtered.map(s => (
            <div key={s.id} className={`bg-white rounded-2xl shadow-sm border border-gray-100 border-l-4 overflow-hidden ${s.color} scholarship-card`}>
              <div className="p-5 md:p-6">
                <div className="flex flex-col md:flex-row md:items-start gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    <span className="text-3xl">{s.icon}</span>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="font-bold text-gray-900 text-lg">{s.name}</h3>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${s.level === 'Central' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                          {s.level}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 mb-2">{s.org}</p>
                      <p className="text-sm text-gray-600">{s.description}</p>
                    </div>
                  </div>

                  <div className="md:text-right flex-shrink-0">
                    <div className="text-2xl font-bold text-green-700">₹{s.amount.toLocaleString()}</div>
                    <div className="text-xs text-gray-400 mb-2">per year</div>
                    <div className="text-xs text-red-600 font-semibold">📅 {new Date(s.deadline).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-4">
                  {s.category.map(c => (
                    <span key={c} className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full font-medium">{c}</span>
                  ))}
                  {s.course.slice(0, 2).map(c => (
                    <span key={c} className="text-xs px-2 py-0.5 bg-blue-50 text-blue-600 rounded-full font-medium">{c}</span>
                  ))}
                </div>

                <div className="flex gap-3 mt-4">
                  <button
                    onClick={() => setExpandedId(expandedId === s.id ? null : s.id)}
                    className="px-4 py-2 border border-gray-200 text-gray-700 text-sm font-medium rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    {expandedId === s.id ? 'Hide Details ▲' : 'View Details ▼'}
                  </button>
                  <Link
                    to="/otr"
                    className="px-4 py-2 bg-green-700 text-white text-sm font-semibold rounded-xl hover:bg-green-800 transition-colors"
                  >
                    Apply Now →
                  </Link>
                </div>

                {/* Expanded details */}
                {expandedId === s.id && (
                  <div className="mt-5 pt-5 border-t border-gray-100 grid md:grid-cols-2 gap-5">
                    <div>
                      <h4 className="font-bold text-gray-900 mb-3 text-sm">Eligibility Criteria</h4>
                      <ul className="space-y-1.5">
                        {s.eligibility.map((e, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                            <span className="text-green-600 mt-0.5">✓</span>
                            <span>{e}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="text-xs text-gray-400 mt-2">Income limit: ₹{s.income.toLocaleString()}/year</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-3 text-sm">Required Documents</h4>
                      <ul className="space-y-1.5">
                        {s.documents.map((d, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                            <span className="text-blue-500 mt-0.5">📄</span>
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-10 px-4 bg-gray-50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-xl font-bold text-gray-900 mb-3">Don't have OTR yet?</h2>
          <p className="text-gray-600 text-sm mb-5">OTR is required for all scholarship applications. Complete your One-Time Registration in 15 minutes.</p>
          <Link to="/otr" className="inline-block px-8 py-3 gradient-cta text-white font-bold rounded-xl hover:opacity-90 transition-opacity">
            Register for OTR — ₹250
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
