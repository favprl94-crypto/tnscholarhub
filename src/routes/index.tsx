import { createFileRoute, Link } from '@tanstack/react-router'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <NotificationBanner />
      <HeroSection />
      <QuickActions />
      <ScholarshipHighlights />
      <ImpactDashboard />
      <HowItWorks />
      <EligibilityChecker />
      <Testimonials />
      <CTASection />
      <Footer />
    </div>
  )
}

function NotificationBanner() {
  return (
    <div className="bg-amber-50 border-b border-amber-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2 text-sm text-amber-800">
          <span className="pulse-badge w-2 h-2 bg-amber-500 rounded-full inline-block"></span>
          <span className="font-medium">Deadline Alert:</span>
          <span>Post Matric Scholarship applications close on <strong>31 Jan 2025</strong>. Apply now!</span>
        </div>
        <Link to="/scholarships" className="text-xs font-semibold text-amber-700 hover:text-amber-900 underline whitespace-nowrap">
          View All Deadlines →
        </Link>
      </div>
    </div>
  )
}

function HeroSection() {
  return (
    <section className="gradient-hero text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full pulse-badge"></span>
              <span className="text-sm font-medium">Official Scholarship Portal — Tamil Nadu</span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-5">
              One Hub for All
              <span className="block text-green-400">TN Scholarships</span>
            </h1>

            <p className="text-lg text-blue-100 mb-8 leading-relaxed">
              Register Once. Apply Everywhere. Access 20+ state and central government scholarships for Tamil Nadu students — OC, BC, MBC, SC, ST categories — all from a single platform.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              <Link
                to="/otr"
                className="px-6 py-3 bg-white text-green-800 font-bold rounded-xl hover:bg-green-50 transition-all shadow-lg"
              >
                🪪 Register OTR — ₹250
              </Link>
              <Link
                to="/scholarships"
                className="px-6 py-3 bg-white/20 backdrop-blur-sm border border-white/40 text-white font-semibold rounded-xl hover:bg-white/30 transition-all"
              >
                🎓 Browse Scholarships
              </Link>
            </div>

            {/* Language toggle hint */}
            <p className="text-sm text-blue-200">
              🌐 Available in <strong>Tamil & English</strong> | தமிழ் & English
            </p>
          </div>

          {/* Right side stats */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: '🎓', value: '2.4L+', label: 'Students Registered', color: 'from-green-500/30 to-green-600/20' },
              { icon: '📋', value: '20+', label: 'Scholarships Listed', color: 'from-blue-500/30 to-blue-600/20' },
              { icon: '✅', value: '₹186 Cr', label: 'Funds Disbursed', color: 'from-purple-500/30 to-purple-600/20' },
              { icon: '⚡', value: '15 min', label: 'Avg. OTR Time', color: 'from-orange-500/30 to-orange-600/20' },
            ].map(stat => (
              <div key={stat.label} className={`stat-card rounded-2xl p-5 bg-gradient-to-br ${stat.color}`}>
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-blue-100 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Wave divider */}
      <div className="h-12 bg-white" style={{ clipPath: 'ellipse(55% 100% at 50% 100%)' }}></div>
    </section>
  )
}

function QuickActions() {
  const actions = [
    {
      icon: '🪪',
      title: 'Register OTR',
      desc: 'Complete your One-Time Registration to access all scholarships',
      link: '/otr',
      color: 'border-green-200 bg-green-50 hover:bg-green-100',
      badge: '₹250 fee',
      badgeColor: 'bg-green-100 text-green-800',
    },
    {
      icon: '🎓',
      title: 'Apply for Scholarship',
      desc: 'Browse and apply to 20+ state & central government scholarships',
      link: '/scholarships',
      color: 'border-blue-200 bg-blue-50 hover:bg-blue-100',
      badge: '20+ schemes',
      badgeColor: 'bg-blue-100 text-blue-800',
    },
    {
      icon: '📊',
      title: 'Track Application',
      desc: 'Check real-time status of your scholarship applications',
      link: '/dashboard',
      color: 'border-purple-200 bg-purple-50 hover:bg-purple-100',
      badge: 'Live status',
      badgeColor: 'bg-purple-100 text-purple-800',
    },
    {
      icon: '🔍',
      title: 'Check Eligibility',
      desc: 'Find out which scholarships you qualify for in 2 minutes',
      link: '#eligibility',
      color: 'border-orange-200 bg-orange-50 hover:bg-orange-100',
      badge: 'Smart tool',
      badgeColor: 'bg-orange-100 text-orange-800',
    },
  ]

  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">What would you like to do?</h2>
          <p className="text-gray-500 mt-2">Everything you need, in one place</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {actions.map(action => (
            <Link
              key={action.title}
              to={action.link as any}
              className={`block p-6 rounded-2xl border-2 transition-all cursor-pointer ${action.color} group`}
            >
              <div className="text-4xl mb-3">{action.icon}</div>
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-bold text-gray-900 text-lg">{action.title}</h3>
              </div>
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">{action.desc}</p>
              <span className={`inline-block text-xs font-semibold px-2 py-1 rounded-full ${action.badgeColor}`}>
                {action.badge}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

const featuredScholarships = [
  {
    name: 'National Merit Scholarship',
    org: 'Government of India',
    amount: '₹12,000/year',
    category: ['OC', 'BC', 'MBC'],
    deadline: '31 Jan 2025',
    desc: 'For students scoring 60%+ in Class 10 or 12 from recognized boards.',
    icon: '🏆',
    color: 'border-l-yellow-400',
  },
  {
    name: 'APJ Abdul Kalam Scholarship',
    org: 'Govt. of Tamil Nadu',
    amount: '₹10,000/year',
    category: ['BC', 'MBC'],
    deadline: '15 Feb 2025',
    desc: 'For BC/MBC students pursuing higher education in TN institutions.',
    icon: '🚀',
    color: 'border-l-blue-400',
  },
  {
    name: 'Post Matric SC/ST Scholarship',
    org: 'Ministry of Social Justice',
    amount: '₹15,000/year',
    category: ['SC', 'ST'],
    deadline: '31 Jan 2025',
    desc: 'Central scholarship for SC/ST students in post-matriculation courses.',
    icon: '🌟',
    color: 'border-l-green-400',
  },
  {
    name: 'Central Medical Education Aid',
    org: 'Ministry of Health',
    amount: '₹25,000/year',
    category: ['All'],
    deadline: '28 Feb 2025',
    desc: 'Financial assistance for students pursuing MBBS, BDS, and related courses.',
    icon: '🏥',
    color: 'border-l-red-400',
  },
  {
    name: 'TN Dr. Ambedkar Scholarship',
    org: 'TN Adi Dravidar Welfare',
    amount: '₹20,000/year',
    category: ['SC', 'ST'],
    deadline: '20 Feb 2025',
    desc: 'For SC students excelling in higher education across TN universities.',
    icon: '⚖️',
    color: 'border-l-purple-400',
  },
  {
    name: 'OBC Pre-Matric Scholarship',
    org: 'Ministry of Social Justice',
    amount: '₹5,500/year',
    category: ['BC', 'MBC', 'OBC'],
    deadline: '15 Mar 2025',
    desc: 'For OBC/BC/MBC students in Classes 9 & 10 from families below income limit.',
    icon: '📚',
    color: 'border-l-teal-400',
  },
]

function ScholarshipHighlights() {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Featured Scholarships</h2>
            <p className="text-gray-500 mt-1">Showing scholarships with nearest deadlines</p>
          </div>
          <Link
            to="/scholarships"
            className="px-5 py-2.5 bg-green-700 text-white text-sm font-semibold rounded-xl hover:bg-green-800 transition-colors"
          >
            View All 20+ Scholarships →
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredScholarships.map(s => (
            <div
              key={s.name}
              className={`bg-white rounded-2xl shadow-sm border border-gray-100 border-l-4 p-5 scholarship-card ${s.color}`}
            >
              <div className="flex items-start justify-between mb-3">
                <span className="text-3xl">{s.icon}</span>
                <div className="text-right">
                  <div className="text-lg font-bold text-green-700">{s.amount}</div>
                  <div className="text-xs text-gray-400">per year</div>
                </div>
              </div>

              <h3 className="font-bold text-gray-900 mb-1">{s.name}</h3>
              <p className="text-xs text-gray-500 mb-3 font-medium">{s.org}</p>
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">{s.desc}</p>

              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {s.category.map(cat => (
                    <span key={cat} className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full font-medium">
                      {cat}
                    </span>
                  ))}
                </div>
                <span className="text-xs text-red-600 font-semibold">📅 {s.deadline}</span>
              </div>

              <Link
                to="/scholarships"
                className="mt-4 block w-full text-center py-2 border-2 border-green-700 text-green-700 text-sm font-semibold rounded-xl hover:bg-green-700 hover:text-white transition-all"
              >
                Apply Now
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ImpactDashboard() {
  const stats = [
    { label: 'Students Registered', value: '2,42,860', icon: '👨‍🎓', suffix: '' },
    { label: 'Scholarships Applied', value: '1,89,440', icon: '📝', suffix: '' },
    { label: 'Scholarships Approved', value: '1,56,230', icon: '✅', suffix: '' },
    { label: 'Funds Disbursed', value: '₹186 Cr', icon: '💰', suffix: '' },
  ]

  const categoryStats = [
    { cat: 'SC/ST', pct: 78, color: 'bg-green-500' },
    { cat: 'BC/MBC', pct: 65, color: 'bg-blue-500' },
    { cat: 'OC (EWS)', pct: 52, color: 'bg-purple-500' },
    { cat: 'Minorities', pct: 71, color: 'bg-orange-500' },
  ]

  return (
    <section className="py-16 px-4 gradient-cta text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Scholarship Impact Dashboard</h2>
          <p className="text-green-200">Real-time data — last updated 28 Nov 2024</p>
        </div>

        {/* Main stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {stats.map(s => (
            <div key={s.label} className="stat-card rounded-2xl p-5 text-center">
              <div className="text-4xl mb-2">{s.icon}</div>
              <div className="text-2xl md:text-3xl font-bold text-white mb-1">{s.value}</div>
              <div className="text-sm text-green-200">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Category breakdown */}
        <div className="stat-card rounded-2xl p-6">
          <h3 className="font-bold text-lg mb-5 text-center">Category-wise Approval Rate</h3>
          <div className="space-y-4 max-w-2xl mx-auto">
            {categoryStats.map(c => (
              <div key={c.cat}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-medium">{c.cat}</span>
                  <span className="text-green-300 font-bold">{c.pct}%</span>
                </div>
                <div className="h-2.5 bg-white/20 rounded-full overflow-hidden">
                  <div className={`h-full ${c.color} rounded-full`} style={{ width: `${c.pct}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function HowItWorks() {
  const steps = [
    { step: '01', icon: '📱', title: 'Register with Mobile', desc: 'Visit OTR portal and register with your active mobile number. A reference number is sent via SMS.' },
    { step: '02', icon: '📲', title: 'Download NSP OTR App', desc: 'Download the NSP OTR App and Aadhaar Face RD App from the Play Store or App Store.' },
    { step: '03', icon: '👤', title: 'Face Authentication', desc: 'Complete Aadhaar-based face authentication using the Aadhaar Face RD App to verify your identity.' },
    { step: '04', icon: '🪪', title: 'Get Your OTR ID', desc: 'Your unique OTR ID is generated. Pay ₹250 registration fee to activate your account.' },
    { step: '05', icon: '🎓', title: 'Apply for Scholarships', desc: 'Use your OTR ID to browse and apply for any eligible scholarships — state or central schemes.' },
    { step: '06', icon: '💳', title: 'Receive Funds', desc: 'Approved scholarship amounts are directly credited to your Aadhaar-linked bank account.' },
  ]

  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">How It Works</h2>
          <p className="text-gray-500 mt-2">From registration to receiving your scholarship in 6 simple steps</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <div key={s.step} className="flex gap-4 p-5 rounded-2xl bg-gray-50 border border-gray-100">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 gradient-cta rounded-xl flex items-center justify-center">
                  <span className="text-2xl">{s.icon}</span>
                </div>
              </div>
              <div>
                <div className="text-xs font-bold text-green-700 mb-1">STEP {s.step}</div>
                <h3 className="font-bold text-gray-900 mb-1">{s.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 p-5 bg-amber-50 border border-amber-200 rounded-2xl flex items-start gap-3">
          <span className="text-2xl">⚠️</span>
          <div>
            <p className="font-bold text-amber-900">Important Note</p>
            <p className="text-sm text-amber-800 mt-1">
              Generating an OTR ID does <strong>not</strong> mean you have applied for a scholarship. OTR is only a one-time registration step — you must separately apply for each scholarship scheme after getting your OTR ID.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function EligibilityChecker() {
  return (
    <section id="eligibility" className="py-16 px-4 bg-gray-50">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Smart Eligibility Checker</h2>
          <p className="text-gray-500 mt-2">Answer 3 questions and find scholarships you qualify for</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">1. What is your caste category?</label>
              <select className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-50">
                <option value="">Select category</option>
                <option>OC (Open Category)</option>
                <option>BC (Backward Class)</option>
                <option>MBC (Most Backward Class)</option>
                <option>SC (Scheduled Caste)</option>
                <option>ST (Scheduled Tribe)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">2. What course are you pursuing?</label>
              <select className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-50">
                <option value="">Select course type</option>
                <option>Engineering (B.E / B.Tech)</option>
                <option>Medical (MBBS / BDS)</option>
                <option>Arts & Science (B.A / B.Sc / B.Com)</option>
                <option>Polytechnic / Diploma</option>
                <option>ITI / Vocational</option>
                <option>Post Graduation (M.A / M.Sc / MBA)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">3. What is your annual family income?</label>
              <select className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-50">
                <option value="">Select income range</option>
                <option>Below ₹1,00,000</option>
                <option>₹1,00,000 – ₹2,00,000</option>
                <option>₹2,00,000 – ₹3,50,000</option>
                <option>₹3,50,000 – ₹5,00,000</option>
                <option>Above ₹5,00,000</option>
              </select>
            </div>

            <Link
              to="/scholarships"
              className="block w-full text-center py-3.5 bg-green-700 text-white font-bold rounded-xl hover:bg-green-800 transition-colors"
            >
              🔍 Check My Eligibility & Find Scholarships
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

const testimonials = [
  {
    name: 'Kavitha R.',
    college: 'Anna University, Chennai',
    category: 'BC',
    scholarship: 'APJ Abdul Kalam Scholarship',
    quote: 'The OTR process was smooth and the team helped me throughout. I received ₹10,000 within 3 weeks of applying!',
    avatar: 'KR',
    color: 'bg-blue-100 text-blue-700',
  },
  {
    name: 'Murugesan S.',
    college: 'Govt. Medical College, Madurai',
    category: 'SC',
    scholarship: 'Post Matric SC Scholarship',
    quote: 'Without this portal, I would not have known about the Central Medical Education scholarship. Now my fees are fully covered.',
    avatar: 'MS',
    color: 'bg-green-100 text-green-700',
  },
  {
    name: 'Priya D.',
    college: 'Coimbatore Institute of Technology',
    category: 'MBC',
    scholarship: 'National Merit Scholarship',
    quote: 'One registration, and I could apply to multiple schemes. The tracking feature is excellent — I always knew my status.',
    avatar: 'PD',
    color: 'bg-purple-100 text-purple-700',
  },
]

function Testimonials() {
  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Student Success Stories</h2>
          <p className="text-gray-500 mt-2">Real students, real scholarships, real impact</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map(t => (
            <div key={t.name} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm ${t.color}`}>
                  {t.avatar}
                </div>
                <div>
                  <div className="font-bold text-gray-900 text-sm">{t.name}</div>
                  <div className="text-xs text-gray-500">{t.college}</div>
                </div>
                <span className="ml-auto text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full">{t.category}</span>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed mb-3 italic">"{t.quote}"</p>
              <div className="text-xs text-green-700 font-semibold">🎓 {t.scholarship}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CTASection() {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-3xl mx-auto text-center">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-10">
          <div className="text-5xl mb-4">🎓</div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            Don't Miss Your Scholarship!
          </h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Thousands of Tamil Nadu students are missing out on government scholarships simply because they don't know how to apply. Start your OTR registration today — it takes just 15 minutes.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              to="/otr"
              className="px-8 py-3.5 gradient-cta text-white font-bold rounded-xl hover:opacity-90 transition-opacity shadow-lg"
            >
              Start OTR Registration
            </Link>
            <Link
              to="/contact"
              className="px-8 py-3.5 border-2 border-gray-200 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors"
            >
              Get Help
            </Link>
          </div>
          <p className="text-xs text-gray-400 mt-4">
            Empowering Students Through Scholarships | tnscholarhub.in
          </p>
        </div>
      </div>
    </section>
  )
}
