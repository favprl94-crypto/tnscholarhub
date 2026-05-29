import { createFileRoute, Link } from '@tanstack/react-router'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'

export const Route = createFileRoute('/aadhaar')({
  component: AadhaarPage,
})

function AadhaarPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="gradient-hero text-white py-14 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-1.5 mb-5">
            <span className="text-sm font-medium">🆔 Aadhaar Guidelines</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Aadhaar Requirements for OTR & Scholarships</h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            Aadhaar is the backbone of the OTR verification process. Understand all requirements to avoid errors or rejection.
          </p>
        </div>
      </section>

      <section className="py-14 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Must-Know Rules */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Essential Aadhaar Rules</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                {
                  icon: '🔒',
                  title: 'Aadhaar is Mandatory',
                  desc: 'A valid Aadhaar card (or EID) is required for all OTR registrations. Your Aadhaar details are used for identity verification through face/fingerprint authentication.',
                  color: 'border-blue-200 bg-blue-50',
                  titleColor: 'text-blue-800',
                },
                {
                  icon: '👥',
                  title: 'One OTR Per Student',
                  desc: 'Each student can have only ONE OTR. Your Aadhaar is linked to your OTR — attempting to register again with the same Aadhaar will fail, and using different Aadhaar IDs for multiple OTRs may lead to disqualification.',
                  color: 'border-red-200 bg-red-50',
                  titleColor: 'text-red-800',
                },
                {
                  icon: '📋',
                  title: 'Demographic Details Must Match',
                  desc: 'Your name, date of birth, and gender in the scholarship application must exactly match your Aadhaar records. Even minor differences (e.g., "Murugan" vs "Murughan") will cause rejection.',
                  color: 'border-orange-200 bg-orange-50',
                  titleColor: 'text-orange-800',
                },
                {
                  icon: '👨‍👩‍👦',
                  title: 'Parent OTR for Minors',
                  desc: 'A parent or guardian can create a maximum of 2 OTRs for their minor children (below 18 years) using the parent\'s Aadhaar. The minor\'s own Aadhaar is preferred if available.',
                  color: 'border-green-200 bg-green-50',
                  titleColor: 'text-green-800',
                },
              ].map(r => (
                <div key={r.title} className={`rounded-2xl border-2 p-5 ${r.color}`}>
                  <div className="text-3xl mb-3">{r.icon}</div>
                  <h3 className={`font-bold text-lg mb-2 ${r.titleColor}`}>{r.title}</h3>
                  <p className="text-sm text-gray-700 leading-relaxed">{r.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* EID Section */}
          <div className="mb-10 bg-indigo-50 border border-indigo-200 rounded-2xl p-6">
            <div className="flex items-start gap-4">
              <span className="text-4xl">🪪</span>
              <div>
                <h3 className="font-bold text-indigo-900 text-xl mb-2">Using EID (Enrolment ID) Instead of Aadhaar</h3>
                <p className="text-indigo-800 text-sm leading-relaxed mb-4">
                  If a student does not yet have an Aadhaar card, they can use the <strong>EID (Aadhaar Enrolment ID)</strong> — a 28-digit number found on the Aadhaar enrolment slip received after biometric registration at an Aadhaar centre.
                </p>
                <div className="grid md:grid-cols-2 gap-3">
                  {[
                    'EID is a 28-digit number on the enrollment slip',
                    'EID is valid for 6 months from the date of enrollment',
                    'EID can be used for OTR if Aadhaar is not yet received',
                    'Update OTR with actual Aadhaar once received',
                    'EID-based authentication may have limited options',
                    'Visit nearest Aadhaar center if EID has expired',
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm text-indigo-800">
                      <span className="text-indigo-500 mt-0.5 flex-shrink-0">•</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Demographic Mismatch section */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">How to Avoid Demographic Mismatch</h2>
            <p className="text-gray-600 mb-6 text-sm leading-relaxed">
              A demographic mismatch between your Aadhaar details and scholarship application details is one of the most common reasons for rejection. Follow these guidelines to ensure consistency.
            </p>

            <div className="space-y-3">
              {[
                {
                  issue: 'Name Spelling Differences',
                  example: 'Aadhaar: "KAVITHA R" vs Application: "Kavita R"',
                  solution: 'Use the exact spelling as shown in your Aadhaar card. Do not use short forms, nick names, or alternate spellings.',
                  icon: '📝',
                },
                {
                  issue: 'Date of Birth Format Errors',
                  example: 'Aadhaar: 15/08/2003 vs Application: 08/15/2003',
                  solution: 'Always use the date of birth exactly as shown in Aadhaar: DD/MM/YYYY format. Cross-verify with your birth certificate.',
                  icon: '📅',
                },
                {
                  issue: 'Gender Mismatch',
                  example: 'Aadhaar: Male vs Application: Other',
                  solution: 'Gender in the application must match exactly with what is in your Aadhaar card (Male/Female/Transgender).',
                  icon: '👤',
                },
                {
                  issue: 'Address Differences',
                  example: 'Aadhaar: "Chennai" vs Application: "Madras"',
                  solution: 'Use the address as it appears in your Aadhaar. Avoid historical or informal names for cities and places.',
                  icon: '🏠',
                },
              ].map(item => (
                <div key={item.issue} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                  <div className="flex items-start gap-4">
                    <span className="text-2xl">{item.icon}</span>
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900 mb-1">{item.issue}</h4>
                      <div className="text-xs text-red-600 bg-red-50 px-3 py-1.5 rounded-lg mb-2 font-mono">
                        Example: {item.example}
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        <strong>Solution:</strong> {item.solution}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Update Aadhaar section */}
          <div className="mb-10 bg-green-50 border border-green-200 rounded-2xl p-6">
            <h3 className="font-bold text-green-900 text-lg mb-3">🔄 Need to Update Aadhaar Details?</h3>
            <p className="text-sm text-green-800 mb-4 leading-relaxed">
              If your Aadhaar has incorrect or outdated information, update it before starting OTR registration. Aadhaar updates can be done online (via myAadhaar portal) or at any Aadhaar Seva Kendra.
            </p>
            <div className="grid md:grid-cols-3 gap-3 text-sm">
              {[
                { method: 'Online', desc: 'Visit myaadhaar.uidai.gov.in for name, address, DOB updates (limited)' },
                { method: 'Aadhaar Centre', desc: 'Visit nearest Aadhaar Seva Kendra with original documents' },
                { method: 'Post Office', desc: 'Selected post offices offer Aadhaar update services' },
              ].map(m => (
                <div key={m.method} className="bg-white rounded-xl p-4 border border-green-100">
                  <div className="font-semibold text-green-800 mb-1">{m.method}</div>
                  <p className="text-green-700 text-xs leading-relaxed">{m.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Summary checklist */}
          <div className="bg-gray-900 rounded-2xl p-6 text-white">
            <h3 className="font-bold text-xl mb-4">✅ Aadhaar Checklist Before OTR</h3>
            <div className="grid md:grid-cols-2 gap-2">
              {[
                'Aadhaar card / EID is available and valid',
                'Name spelling matches what you\'ll use in application',
                'Date of birth is correct in Aadhaar',
                'Gender is correctly recorded in Aadhaar',
                'Mobile number is linked to Aadhaar (for OTP)',
                'Aadhaar Face RD App is downloaded',
                'Aadhaar is not already used for another OTR',
                'For minors — parent Aadhaar is available if needed',
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2 text-sm text-gray-300">
                  <span className="text-green-400 mt-0.5 flex-shrink-0">□</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <Link
                to="/otr"
                className="inline-block px-6 py-3 bg-green-600 text-white font-bold rounded-xl hover:bg-green-500 transition-colors"
              >
                Ready? Start OTR Registration →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
